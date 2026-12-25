# Campus data sources

The [pedestrian and grounds extract](walks.json.gz) contains a projected, filtered subset of [OpenStreetMap](https://www.openstreetmap.org/relation/18447148). © OpenStreetMap contributors. Available under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). See [attribution and terms](https://www.openstreetmap.org/copyright). The OSM-derived database of campus paths is provided on these same terms. Keep this attribution and make the source data and associated processing available when redistributing.

The separate [massing records](lots.json.gz) are derived from the City of Toronto’s [3D Massing](https://open.toronto.ca/dataset/3d-massing/) dataset. Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).

[collect.js](collect.js) extracts the two inputs separately. The [build workflow](WORKFLOW.md) describes the processing, manual connections, geometry and collision checks that produce campus.gz, paths.gz and guide.gz. Inferred connections are for virtual exploration only. No video, photography or imagery from a mapping service forms part of these files.
