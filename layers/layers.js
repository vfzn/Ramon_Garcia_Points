var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Indigena1_1 = new ol.format.GeoJSON();
var features_Indigena1_1 = format_Indigena1_1.readFeatures(json_Indigena1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Indigena1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indigena1_1.addFeatures(features_Indigena1_1);
var lyr_Indigena1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indigena1_1, 
                style: style_Indigena1_1,
                popuplayertitle: 'Indigena 1',
                interactive: true,
                title: 'Indigena 1'
            });
var format_PuntosRamonGarica_2 = new ol.format.GeoJSON();
var features_PuntosRamonGarica_2 = format_PuntosRamonGarica_2.readFeatures(json_PuntosRamonGarica_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosRamonGarica_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosRamonGarica_2.addFeatures(features_PuntosRamonGarica_2);
var lyr_PuntosRamonGarica_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosRamonGarica_2, 
                style: style_PuntosRamonGarica_2,
                popuplayertitle: 'Puntos Ramon Garica',
                interactive: true,
                title: '<img src="styles/legend/PuntosRamonGarica_2.png" /> Puntos Ramon Garica'
            });
var format_DoaMirelba_3 = new ol.format.GeoJSON();
var features_DoaMirelba_3 = format_DoaMirelba_3.readFeatures(json_DoaMirelba_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DoaMirelba_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DoaMirelba_3.addFeatures(features_DoaMirelba_3);
var lyr_DoaMirelba_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DoaMirelba_3, 
                style: style_DoaMirelba_3,
                popuplayertitle: 'Doña Mirelba',
                interactive: true,
                title: '<img src="styles/legend/DoaMirelba_3.png" /> Doña Mirelba'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Indigena1_1.setVisible(true);lyr_PuntosRamonGarica_2.setVisible(true);lyr_DoaMirelba_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Indigena1_1,lyr_PuntosRamonGarica_2,lyr_DoaMirelba_3];
lyr_Indigena1_1.set('fieldAliases', {'qc_id': 'qc_id', 'id': 'id', 'name': 'name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudemode': 'altitudemode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'draworder': 'draworder', 'icon': 'icon', });
lyr_PuntosRamonGarica_2.set('fieldAliases', {'qc_id': 'qc_id', 'id': 'id', 'name': 'name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudemode': 'altitudemode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'draworder': 'draworder', 'icon': 'icon', });
lyr_DoaMirelba_3.set('fieldAliases', {'qc_id': 'qc_id', 'id': 'id', 'name': 'name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudemode': 'altitudemode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'draworder': 'draworder', 'icon': 'icon', });
lyr_Indigena1_1.set('fieldImages', {'qc_id': '', 'id': '', 'name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudemode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'draworder': '', 'icon': '', });
lyr_PuntosRamonGarica_2.set('fieldImages', {'qc_id': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudemode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'draworder': 'Range', 'icon': 'TextEdit', });
lyr_DoaMirelba_3.set('fieldImages', {'qc_id': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudemode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'draworder': 'Range', 'icon': 'TextEdit', });
lyr_Indigena1_1.set('fieldLabels', {'qc_id': 'no label', 'id': 'no label', 'name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudemode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'draworder': 'no label', 'icon': 'no label', });
lyr_PuntosRamonGarica_2.set('fieldLabels', {'qc_id': 'inline label - always visible', 'id': 'inline label - always visible', 'name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudemode': 'no label', 'tessellate': 'inline label - always visible', 'extrude': 'no label', 'visibility': 'inline label - always visible', 'draworder': 'no label', 'icon': 'inline label - always visible', });
lyr_DoaMirelba_3.set('fieldLabels', {'qc_id': 'no label', 'id': 'no label', 'name': 'inline label - always visible', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'inline label - always visible', 'altitudemode': 'no label', 'tessellate': 'inline label - visible with data', 'extrude': 'no label', 'visibility': 'no label', 'draworder': 'no label', 'icon': 'no label', });
lyr_DoaMirelba_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});