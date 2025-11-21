ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-4.012128, 5.308141, -3.939338, 5.366985]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_watercourse_1 = new ol.format.GeoJSON();
var features_watercourse_1 = format_watercourse_1.readFeatures(json_watercourse_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_watercourse_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_watercourse_1.addFeatures(features_watercourse_1);
var lyr_watercourse_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_watercourse_1, 
                style: style_watercourse_1,
                popuplayertitle: 'watercourse',
                interactive: true,
                title: '<img src="styles/legend/watercourse_1.png" /> watercourse'
            });
var format_Commune_Cocody_2 = new ol.format.GeoJSON();
var features_Commune_Cocody_2 = format_Commune_Cocody_2.readFeatures(json_Commune_Cocody_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Commune_Cocody_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Commune_Cocody_2.addFeatures(features_Commune_Cocody_2);
var lyr_Commune_Cocody_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Commune_Cocody_2, 
                style: style_Commune_Cocody_2,
                popuplayertitle: 'Commune_Cocody',
                interactive: true,
                title: '<img src="styles/legend/Commune_Cocody_2.png" /> Commune_Cocody'
            });
var format_quartiers_3 = new ol.format.GeoJSON();
var features_quartiers_3 = format_quartiers_3.readFeatures(json_quartiers_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_quartiers_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_quartiers_3.addFeatures(features_quartiers_3);
var lyr_quartiers_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_quartiers_3, 
                style: style_quartiers_3,
                popuplayertitle: 'quartiers',
                interactive: true,
                title: '<img src="styles/legend/quartiers_3.png" /> quartiers'
            });
var format_buildings_4 = new ol.format.GeoJSON();
var features_buildings_4 = format_buildings_4.readFeatures(json_buildings_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_buildings_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buildings_4.addFeatures(features_buildings_4);
var lyr_buildings_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buildings_4, 
                style: style_buildings_4,
                popuplayertitle: 'buildings',
                interactive: true,
                title: '<img src="styles/legend/buildings_4.png" /> buildings'
            });
var format_waterways_5 = new ol.format.GeoJSON();
var features_waterways_5 = format_waterways_5.readFeatures(json_waterways_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_waterways_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_waterways_5.addFeatures(features_waterways_5);
var lyr_waterways_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_waterways_5, 
                style: style_waterways_5,
                popuplayertitle: 'waterways',
                interactive: true,
                title: '<img src="styles/legend/waterways_5.png" /> waterways'
            });
var format_voirie_6 = new ol.format.GeoJSON();
var features_voirie_6 = format_voirie_6.readFeatures(json_voirie_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_voirie_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_voirie_6.addFeatures(features_voirie_6);
var lyr_voirie_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_voirie_6, 
                style: style_voirie_6,
                popuplayertitle: 'voirie',
                interactive: true,
                title: '<img src="styles/legend/voirie_6.png" /> voirie'
            });
var format_voirie_future_7 = new ol.format.GeoJSON();
var features_voirie_future_7 = format_voirie_future_7.readFeatures(json_voirie_future_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_voirie_future_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_voirie_future_7.addFeatures(features_voirie_future_7);
var lyr_voirie_future_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_voirie_future_7, 
                style: style_voirie_future_7,
                popuplayertitle: 'voirie_future',
                interactive: true,
                title: '<img src="styles/legend/voirie_future_7.png" /> voirie_future'
            });
var format_ecoles_8 = new ol.format.GeoJSON();
var features_ecoles_8 = format_ecoles_8.readFeatures(json_ecoles_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ecoles_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ecoles_8.addFeatures(features_ecoles_8);
var lyr_ecoles_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ecoles_8, 
                style: style_ecoles_8,
                popuplayertitle: 'ecoles',
                interactive: true,
                title: '<img src="styles/legend/ecoles_8.png" /> ecoles'
            });
var format_equipements_9 = new ol.format.GeoJSON();
var features_equipements_9 = format_equipements_9.readFeatures(json_equipements_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_equipements_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_equipements_9.addFeatures(features_equipements_9);
var lyr_equipements_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_equipements_9, 
                style: style_equipements_9,
                popuplayertitle: 'equipements',
                interactive: true,
                title: '<img src="styles/legend/equipements_9.png" /> equipements'
            });
var format_feux_signalisation_10 = new ol.format.GeoJSON();
var features_feux_signalisation_10 = format_feux_signalisation_10.readFeatures(json_feux_signalisation_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_feux_signalisation_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_feux_signalisation_10.addFeatures(features_feux_signalisation_10);
var lyr_feux_signalisation_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_feux_signalisation_10, 
                style: style_feux_signalisation_10,
                popuplayertitle: 'feux_signalisation',
                interactive: true,
                title: '<img src="styles/legend/feux_signalisation_10.png" /> feux_signalisation'
            });

lyr_OSMStandard_0.setVisible(true);lyr_watercourse_1.setVisible(true);lyr_Commune_Cocody_2.setVisible(true);lyr_quartiers_3.setVisible(true);lyr_buildings_4.setVisible(true);lyr_waterways_5.setVisible(true);lyr_voirie_6.setVisible(true);lyr_voirie_future_7.setVisible(true);lyr_ecoles_8.setVisible(true);lyr_equipements_9.setVisible(true);lyr_feux_signalisation_10.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_watercourse_1,lyr_Commune_Cocody_2,lyr_quartiers_3,lyr_buildings_4,lyr_waterways_5,lyr_voirie_6,lyr_voirie_future_7,lyr_ecoles_8,lyr_equipements_9,lyr_feux_signalisation_10];
lyr_watercourse_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Commune_Cocody_2.set('fieldAliases', {'AREA': 'AREA', 'COMMUNE': 'COMMUNE', 'code': 'code', });
lyr_quartiers_3.set('fieldAliases', {'AREA': 'AREA', 'COMMUNE': 'COMMUNE', 'NOM_QUAR': 'NOM_QUAR', });
lyr_buildings_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', });
lyr_waterways_5.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'width': 'width', 'name': 'name', });
lyr_voirie_6.set('fieldAliases', {'NAME': 'NAME', 'SHAPE_LEN': 'SHAPE_LEN', 'NATURE': 'NATURE', 'LENGTH': 'LENGTH', });
lyr_voirie_future_7.set('fieldAliases', {'AFFECT': 'AFFECT', 'LENGTH': 'LENGTH', });
lyr_ecoles_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOM': 'NOM', 'TYPE': 'TYPE', 'X_COORD': 'X_COORD', 'Y_COORD': 'Y_COORD', });
lyr_equipements_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOM': 'NOM', 'NATURE': 'NATURE', 'X_COORD': 'X_COORD', 'Y_COORD': 'Y_COORD', });
lyr_feux_signalisation_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'X_COORD': 'X_COORD', 'Y_COORD': 'Y_COORD', 'COMMUNE': 'COMMUNE', 'IDENTIFICA': 'IDENTIFICA', 'LOC_GéOG': 'LOC_GéOG', });
lyr_watercourse_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Commune_Cocody_2.set('fieldImages', {'AREA': 'TextEdit', 'COMMUNE': 'TextEdit', 'code': 'Range', });
lyr_quartiers_3.set('fieldImages', {'AREA': 'TextEdit', 'COMMUNE': 'TextEdit', 'NOM_QUAR': 'TextEdit', });
lyr_buildings_4.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', });
lyr_waterways_5.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'width': 'Range', 'name': 'TextEdit', });
lyr_voirie_6.set('fieldImages', {'NAME': 'TextEdit', 'SHAPE_LEN': 'TextEdit', 'NATURE': 'TextEdit', 'LENGTH': 'TextEdit', });
lyr_voirie_future_7.set('fieldImages', {'AFFECT': 'TextEdit', 'LENGTH': 'TextEdit', });
lyr_ecoles_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'NOM': 'TextEdit', 'TYPE': 'TextEdit', 'X_COORD': 'TextEdit', 'Y_COORD': 'TextEdit', });
lyr_equipements_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'NOM': 'TextEdit', 'NATURE': 'TextEdit', 'X_COORD': 'TextEdit', 'Y_COORD': 'TextEdit', });
lyr_feux_signalisation_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'X_COORD': 'TextEdit', 'Y_COORD': 'TextEdit', 'COMMUNE': 'TextEdit', 'IDENTIFICA': 'TextEdit', 'LOC_GéOG': 'TextEdit', });
lyr_watercourse_1.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Commune_Cocody_2.set('fieldLabels', {'AREA': 'no label', 'COMMUNE': 'no label', 'code': 'no label', });
lyr_quartiers_3.set('fieldLabels', {'AREA': 'no label', 'COMMUNE': 'no label', 'NOM_QUAR': 'no label', });
lyr_buildings_4.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_waterways_5.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'width': 'no label', 'name': 'no label', });
lyr_voirie_6.set('fieldLabels', {'NAME': 'no label', 'SHAPE_LEN': 'no label', 'NATURE': 'no label', 'LENGTH': 'no label', });
lyr_voirie_future_7.set('fieldLabels', {'AFFECT': 'no label', 'LENGTH': 'no label', });
lyr_ecoles_8.set('fieldLabels', {'OBJECTID': 'no label', 'NOM': 'no label', 'TYPE': 'no label', 'X_COORD': 'no label', 'Y_COORD': 'no label', });
lyr_equipements_9.set('fieldLabels', {'OBJECTID': 'no label', 'NOM': 'no label', 'NATURE': 'no label', 'X_COORD': 'no label', 'Y_COORD': 'no label', });
lyr_feux_signalisation_10.set('fieldLabels', {'OBJECTID': 'no label', 'X_COORD': 'no label', 'Y_COORD': 'no label', 'COMMUNE': 'no label', 'IDENTIFICA': 'no label', 'LOC_GéOG': 'no label', });
lyr_feux_signalisation_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});