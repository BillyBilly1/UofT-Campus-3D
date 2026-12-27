// Superseded city roofs, including the demolished Kruger Hall.
const roofs = new Set([138510,138511,138512,138513,138514,138515,138516,138517,138518,138519,138520,138521,138522,138523,139680,139681,139682,139683,139684,139685,139686,139687,139688]);
export function coreSurveyRoof(id) { return roofs.has(id); }
