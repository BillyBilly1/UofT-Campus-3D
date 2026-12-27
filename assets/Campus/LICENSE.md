# Campus data sources

The [pedestrian and grounds extract](walks.json.gz) contains a projected, filtered subset of [OpenStreetMap](https://www.openstreetmap.org/relation/18447148). © OpenStreetMap contributors. Available under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). See [attribution and terms](https://www.openstreetmap.org/copyright). The OSM-derived database of campus paths is provided on these same terms. Keep this attribution and make the source data and associated processing available when redistributing.

The separate [massing records](lots.json.gz) are derived from the City of Toronto’s [3D Massing](https://open.toronto.ca/dataset/3d-massing/) dataset. Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).

[collect.js](collect.js) extracts the two inputs separately. The [build workflow](WORKFLOW.md) describes the processing, manual connections, geometry and collision checks that produce campus.gz, paths.gz and guide.gz. Inferred connections are for virtual exploration only. No video, photography or imagery from a mapping service forms part of these files.

## Bloor Street corridor

The projected street axes, point inventory and supplementary side-street rings use © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Negative identifiers in the side-street file refer to OSM ways. The source lists and the [cross-reference procedure](../../tools/bloor-register.py) distinguish these observations from the municipal records.

The corridor also contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) from [3D Massing](https://open.toronto.ca/dataset/3d-massing/), [municipal address points](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/), [Toronto Centreline](https://open.toronto.ca/dataset/toronto-centreline-tcl/), [street trees](https://open.toronto.ca/dataset/street-tree-data/) and [DineSafe](https://open.toronto.ca/dataset/dinesafe/). Orthophotographs were consulted to check the street layout. No photographic facades are distributed in the model. Street names and store identifiers describe the locations represented and do not imply endorsement.

## Yonge Street corridor

The [projected points](../../docs/yonge-pois.csv), street alignments, crossing and public furniture surveys, and supplemental site boundaries incorporate © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Projected OSM coordinates and re-use instructions are in [the survey tooling](../../tools/yonge-survey.py). Address points, street trees, centreline, food premises inspection records and 3D Massing contain information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). Reference photography, personal film and third-party map imagery are not distributed in the model.
