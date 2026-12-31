// Each layer is a separate full scene render within the same shutter interval.
// Resolve only this frame, in linear light. No history or adjacent-frame reads.
const shader = `
@group(0) @binding(0) var samples: texture_2d_array<f32>;
@group(0) @binding(1) var<storage,read_write> rgb: array<u32>;
@compute @workgroup_size(8,8)
fn resolve(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(samples);
  if (any(id.xy >= size)) {return;}
  let n = textureNumLayers(samples);
  var sum = vec3f(0.);
  for(var i = 0u; i < n; i++) {
    let c = textureLoad(samples, id.xy, i, 0).rgb;
    sum += select(pow((c+.055)/1.055,vec3f(2.4)), c/12.92, c<=vec3f(.04045));
  }
  let uv = (vec2f(id.xy)+.5)/vec2f(size)-.5;
  let r2 = dot(uv,uv);
  let v = sum/f32(n) * (1.0 - .50*r2) * EXPOSURE;
  let rec = select(1.055*pow(v,vec3f(1./2.4))-.055, v*12.92, v<=vec3f(.0031308));
  let l = dot(rec,vec3f(.2126,.7152,.0722));
  let mixColor = mix(vec3f(l),rec,1.09);
  let low = 1. - smoothstep(.07,.48,l);
  let tones = mixColor + .072*(smoothstep(.11,.78,l)-.47) +
      vec3f(-.009,.004,.020)*low + vec3f(.007,.002,-.006)*smoothstep(.46,.85,l);
  rgb[id.y*size.x+id.x] = pack4x8unorm(vec4f(tones,1.));
}`;

export async function makeResolve(view, count, lift) {
  const {width,height} = view;
  const context = view.canvas.getContext('webgpu');
  const {device} = view.renderer.backend;
  const {format} = context.getCurrentTexture();
  if (!['bgra8unorm','rgba8unorm'].includes(format)) throw Error(format);
  const samples = device.createTexture({size:[width,height,count], format,
    usage:GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING});
  const size = width*height*4;
  const buffer = device.createBuffer({size,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});
  const read = device.createBuffer({size,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});
  const module = device.createShaderModule({code:shader.replace('EXPOSURE',lift.toFixed(4))});
  const pipeline = await device.createComputePipelineAsync({layout:'auto',compute:{module,entryPoint:'resolve'}});
  const bind = device.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries:[
    {binding:0,resource:samples.createView({dimension:'2d-array'})},{binding:1,resource:{buffer}},
  ]});
  return {
    add(i) {
      const encoder = device.createCommandEncoder();
      encoder.copyTextureToTexture({texture:context.getCurrentTexture()},{texture:samples,origin:[0,0,i]},[width,height,1]);
      device.queue.submit([encoder.finish()]);
    },
    async pixels() {
      const encoder = device.createCommandEncoder();
      const pass = encoder.beginComputePass();
      pass.setPipeline(pipeline);
      pass.setBindGroup(0,bind);
      pass.dispatchWorkgroups(Math.ceil(width/8),Math.ceil(height/8));
      pass.end();
      encoder.copyBufferToBuffer(buffer,0,read,0,size);
      device.queue.submit([encoder.finish()]);
      await read.mapAsync(GPUMapMode.READ);
      const rgba = new Uint8Array(read.getMappedRange());
      const rgb = new Uint8Array(width*height*3);
      for(let i=0,j=0;i<size;i+=4) {
        rgb[j++]=rgba[i]; rgb[j++]=rgba[i+1]; rgb[j++]=rgba[i+2];
      }
      read.unmap();
      return rgb;
    },
  };
}
