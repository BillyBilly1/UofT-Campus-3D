# 7.1.1 迁移清单

原项目及历史归档在独立同卷副本 ca-backup-7.1.1。Git dbf376c 只跟踪 README。inventory.json 记录活跃版本各文件的字节和 SHA-256。历史应用、分析图和输出截图不作为输入。

|范围|旧流程|迁移及验收|
|---|---|---|
|基础建模|scene、city、model、shapes、craft、convert|向量、材质、构件、分组、顶点清理、种子随机、米制变换|
|Campus|will 系列与 metro 校园、南部、北部、trails|逐栋细模、街道、乔灌木、站台、设施、广场、灯光、地形，检查 153 机位及 500 格|
|Chinatown|paving、shop、storefront、interiors、gifts、china 系列|室内、招牌、Huron、街道、地面、架线，检查 29 机位及 144 格|
|交通与人物|traffic、vehicle、streetcar、moped、portrait、people|保留模型，关闭人、司机、乘客、两辆行驶摩托，保留避让和车辆关节|
|导航与操作|runtime、player、locations、world、grade、guide|替换两个控制器，实测跳转、地面、自动门、规划、跟随、导览|
|输入|world/inputs|独立审查开放地理、标牌字形、车型、人物、杆、Huron 构件、提取脚本、许可|
|分发|export、build.py、web|Node 构建和压缩，分区、实例、LOD、离线脚本与 Worker，WebGPU、WebGL 2|
|验收|tests、根入口|旧包和新包同条件 47 机位，漫游、转身、内存、启动、离线、独立重建|
