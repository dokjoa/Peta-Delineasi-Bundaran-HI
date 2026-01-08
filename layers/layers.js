var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_ADMINISTRASIKECAMATAN_AR_25K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_25K_1 = format_ADMINISTRASIKECAMATAN_AR_25K_1.readFeatures(json_ADMINISTRASIKECAMATAN_AR_25K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIKECAMATAN_AR_25K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_AR_25K_1.addFeatures(features_ADMINISTRASIKECAMATAN_AR_25K_1);
var lyr_ADMINISTRASIKECAMATAN_AR_25K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_AR_25K_1, 
                style: style_ADMINISTRASIKECAMATAN_AR_25K_1,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_AR_25K',
                interactive: true,
    title: 'ADMINISTRASIKECAMATAN_AR_25K<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_25K_1_0.png" /> Gambir<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_25K_1_1.png" /> Menteng<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_25K_1_2.png" /> Tanah Abang<br />' });
var format_JalanWilayahStudi_2 = new ol.format.GeoJSON();
var features_JalanWilayahStudi_2 = format_JalanWilayahStudi_2.readFeatures(json_JalanWilayahStudi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanWilayahStudi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanWilayahStudi_2.addFeatures(features_JalanWilayahStudi_2);
var lyr_JalanWilayahStudi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanWilayahStudi_2, 
                style: style_JalanWilayahStudi_2,
                popuplayertitle: 'Jalan Wilayah Studi',
                interactive: true,
    title: 'Jalan Wilayah Studi<br />\
    <img src="styles/legend/JalanWilayahStudi_2_0.png" /> footway<br />\
    <img src="styles/legend/JalanWilayahStudi_2_1.png" /> living_street<br />\
    <img src="styles/legend/JalanWilayahStudi_2_2.png" /> motorway<br />\
    <img src="styles/legend/JalanWilayahStudi_2_3.png" /> motorway_link<br />\
    <img src="styles/legend/JalanWilayahStudi_2_4.png" /> path<br />\
    <img src="styles/legend/JalanWilayahStudi_2_5.png" /> pedestrian<br />\
    <img src="styles/legend/JalanWilayahStudi_2_6.png" /> primary<br />\
    <img src="styles/legend/JalanWilayahStudi_2_7.png" /> primary_link<br />\
    <img src="styles/legend/JalanWilayahStudi_2_8.png" /> residential<br />\
    <img src="styles/legend/JalanWilayahStudi_2_9.png" /> secondary<br />\
    <img src="styles/legend/JalanWilayahStudi_2_10.png" /> secondary_link<br />\
    <img src="styles/legend/JalanWilayahStudi_2_11.png" /> service<br />\
    <img src="styles/legend/JalanWilayahStudi_2_12.png" /> steps<br />\
    <img src="styles/legend/JalanWilayahStudi_2_13.png" /> tertiary<br />\
    <img src="styles/legend/JalanWilayahStudi_2_14.png" /> tertiary_link<br />\
    <img src="styles/legend/JalanWilayahStudi_2_15.png" /> track<br />\
    <img src="styles/legend/JalanWilayahStudi_2_16.png" /> track_grade1<br />\
    <img src="styles/legend/JalanWilayahStudi_2_17.png" /> trunk<br />\
    <img src="styles/legend/JalanWilayahStudi_2_18.png" /> trunk_link<br />\
    <img src="styles/legend/JalanWilayahStudi_2_19.png" /> unclassified<br />\
    <img src="styles/legend/JalanWilayahStudi_2_20.png" /> unknown<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_ADMINISTRASIKECAMATAN_AR_25K_1.setVisible(true);lyr_JalanWilayahStudi_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ADMINISTRASIKECAMATAN_AR_25K_1,lyr_JalanWilayahStudi_2];
lyr_ADMINISTRASIKECAMATAN_AR_25K_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JalanWilayahStudi_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_ADMINISTRASIKECAMATAN_AR_25K_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_JalanWilayahStudi_2.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_ADMINISTRASIKECAMATAN_AR_25K_1.set('fieldLabels', {'KDPPUM': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'KDPBPS': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'UUPP': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'KDEBPS': 'inline label - always visible', 'KDEPUM': 'inline label - always visible', 'KDCBPS': 'inline label - always visible', 'KDCPUM': 'inline label - always visible', 'KDBBPS': 'inline label - always visible', 'KDBPUM': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WIADKD': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WIADKC': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WIADKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WIADPR': 'inline label - always visible', 'TIPADM': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', 'SHAPE_Area': 'inline label - always visible', });
lyr_JalanWilayahStudi_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_JalanWilayahStudi_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});