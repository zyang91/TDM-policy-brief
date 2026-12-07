# Map data

All layers are published by **TransMilenio S.A.** on its open-data portal
(<https://datosabiertos-transmilenio.hub.arcgis.com/>) and were downloaded on
**6 December 2026** as GeoJSON (WGS84) from the ArcGIS FeatureServer
`gis.transmilenio.gov.co/arcgis/rest/services/ConsultaSubgerenciaPlanificacionSITP/Consulta_Planificacion_SITP/FeatureServer`.
Only attribute fields were trimmed; geometries are as published (trunk lines were
requested with a 0.0002° generalisation tolerance to reduce file size).

| File | Layer | Features | Fields kept |
| --- | --- | --- | --- |
| `transmilenio-troncales.geojson` | 5 · Trazados Troncales de TRANSMILENIO | 22 | id_trazado, nom_traz, nom_tronc, le_troncal, ori_traz, fin_traz, fase_tronc, esta_oper |
| `transmilenio-estaciones.geojson` | 2 · Estaciones Troncales de TRANSMILENIO | 152 | nom_est, num_est, id_trazado, ub_est, esta_oper, num_vag |
| `transmicable.geojson` | 14 · Trazados cable | 3 | nom_traz, origen, destino, cable |
| `sitp-zonas.geojson` | 18 · Zonas SITP | 9 | nombre, zona, letra |

Not included (no verified open data): informal transport routes, employer shuttle
routes, geo-referenced climate-hazard zones. The approximate employment-district
points live in `src/data/content.ts` (`employmentClusters`) and are flagged for review.
