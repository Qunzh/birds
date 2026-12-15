/* The birds on the page, and where each sits in the tree of life.
   Edit this file to add photographs or species; index.html reads it and builds everything else.

   ORDERS and FAMILIES are listed in taxonomic sequence (Clements / eBird order); the page keeps that sequence.
     order:  [scientific name, English name, Chinese name]
     family: [scientific name, its order, English name, Chinese name]

   SPECIES: one entry per species, any order (the page sorts them by family, then by their place in this list).
     common, sci (genus + species), zh, family
     photos: [file name in photos/ and thumbs/ without ".jpg", date taken (YYYY-MM-DD), note (optional), place (optional)]
     A species with an empty sci goes under "Not yet identified".

   To add a photograph: run ./add-photos.sh on the exported file(s), then add a line to the species below. */
window.BIRDS = {
/* COVER: the photograph that fills the right half of the page when it opens: [file name, where the bird sits].
   The second part is "across% down%" inside the photograph, so the crop keeps the bird in view. */
cover: ["DSC01272", "60% 40%"],

orders: [
  ["Anseriformes",   "Waterfowl",                 "雁形目"],
  ["Gaviiformes",    "Loons",                     "潜鸟目"],
  ["Pelecaniformes", "Pelicans, herons & ibises", "鹈形目"],
  ["Strigiformes",   "Owls",                      "鸮形目"],
  ["Falconiformes",  "Falcons",                   "隼形目"],
  ["Passeriformes",  "Perching birds",            "雀形目"]
],
families: [
  ["Anatidae",      "Anseriformes",   "Ducks, geese & swans",      "鸭科"],
  ["Gaviidae",      "Gaviiformes",    "Loons",                     "潜鸟科"],
  ["Ardeidae",      "Pelecaniformes", "Herons, egrets & bitterns", "鹭科"],
  ["Strigidae",     "Strigiformes",   "Typical owls",              "鸱鸮科"],
  ["Falconidae",    "Falconiformes",  "Falcons & caracaras",       "隼科"],
  ["Tyrannidae",    "Passeriformes",  "Tyrant flycatchers",        "霸鹟科"],
  ["Alaudidae",     "Passeriformes",  "Larks",                     "百灵科"],
  ["Regulidae",     "Passeriformes",  "Kinglets",                  "戴菊科"],
  ["Sittidae",      "Passeriformes",  "Nuthatches",                "䴓科"],
  ["Certhiidae",    "Passeriformes",  "Treecreepers",              "旋木雀科"],
  ["Mimidae",       "Passeriformes",  "Mockingbirds & thrashers",  "嘲鸫科"],
  ["Turdidae",      "Passeriformes",  "Thrushes",                  "鸫科"],
  ["Passerellidae", "Passeriformes",  "New World sparrows",        "雀鹀科"],
  ["Parulidae",     "Passeriformes",  "New World warblers",        "森莺科"],
  ["Cardinalidae",  "Passeriformes",  "Cardinals & allies",        "美洲雀科"]
],
species: [
  {common:"Brant", sci:"Branta bernicla", zh:"黑雁", family:"Anatidae", photos:[
    ["DSC03348","2026-12-12"],
    ["DSC03359","2026-12-12"],
    ["DSC03329","2026-12-12"],
    ["DSC03377","2026-12-12"],
    ["DSC03303","2026-12-12"]]},
  {common:"Surf Scoter", sci:"Melanitta perspicillata", zh:"斑头海番鸭", family:"Anatidae", photos:[
    ["DSC04329","2026-12-13","Adult male"],
    ["DSC04363","2026-12-13","Adult male"],
    ["DSC04246","2026-12-13","Adult male"],
    ["DSC04215","2026-12-13","Adult male"],
    ["DSC03881","2026-12-13","First winter"],
    ["DSC03898","2026-12-13","First winter"],
    ["DSC03899","2026-12-13","First winter"],
    ["DSC03900","2026-12-13","First winter"],
    ["DSC03902","2026-12-13","First winter"],
    ["DSC03903","2026-12-13","First winter"],
    ["DSC03906","2026-12-13","First winter"],
    ["DSC04112","2026-12-13","First winter"]]},
  {common:"Black Scoter", sci:"Melanitta americana", zh:"美洲黑海番鸭", family:"Anatidae", photos:[
    ["DSC04529","2026-12-13","Male"],
    ["DSC04637","2026-12-13","Male"],
    ["DSC04664","2026-12-13","Male"],
    ["DSC04671","2026-12-13","Male"],
    ["DSC04603","2026-12-13","Male"],
    ["DSC04609","2026-12-13","Male"]]},
  {common:"Bufflehead", sci:"Bucephala albeola", zh:"白枕鹊鸭", family:"Anatidae", photos:[
    ["DSC03048","2026-12-05","Male"],
    ["DSC03052","2026-12-05","Male"],
    ["DSC03060","2026-12-05","Male"]]},
  {common:"Hooded Merganser", sci:"Lophodytes cucullatus", zh:"棕胁秋沙鸭", family:"Anatidae", photos:[
    ["DSC03140","2026-12-05","Male"],
    ["DSC03128","2026-12-05","Male"],
    ["DSC03159","2026-12-05","Male"],
    ["DSC03171","2026-12-05","Male"],
    ["DSC03173","2026-12-05","Male"],
    ["DSC03080","2026-12-05","Female"],
    ["DSC03067","2026-12-05","Female"],
    ["DSC03088","2026-12-05","Female"]]},
  {common:"Red-throated Loon", sci:"Gavia stellata", zh:"红喉潜鸟", family:"Gaviidae", photos:[
    ["DSC03488","2026-12-12","Winter plumage"],
    ["DSC03480","2026-12-12","Winter plumage"],
    ["DSC03485","2026-12-12","Winter plumage"]]},
  {common:"Common Loon", sci:"Gavia immer", zh:"普通潜鸟", family:"Gaviidae", photos:[
    ["DSC04682","2026-12-13","Winter plumage"],
    ["DSC04688","2026-12-13","Winter plumage"],
    ["DSC04675","2026-12-13","Winter plumage"]]},
  {common:"American Bittern", sci:"Botaurus lentiginosus", zh:"美洲麻鳽", family:"Ardeidae", photos:[
    ["DSC02113","2026-10-10"],
    ["DSC02066","2026-10-10"]]},
  {common:"Great Blue Heron", sci:"Ardea herodias", zh:"大蓝鹭", family:"Ardeidae", photos:[
    ["DSC01586","2026-09-30"],
    ["DSC01597","2026-09-30"],
    ["DSC01625","2026-09-30"]]},
  {common:"Barred Owl", sci:"Strix varia", zh:"横斑林鸮", family:"Strigidae", photos:[
    ["DSC01272","2026-09-16"],
    ["DSC01292","2026-09-16"],
    ["DSC01305","2026-09-16"],
    ["DSC01307","2026-09-16"]]},
  {common:"American Kestrel", sci:"Falco sparverius", zh:"美洲隼", family:"Falconidae", photos:[
    ["American_Kestrel_6","2025-11-27","Female"],
    ["American_Kestrel_1","2025-11-27","Female"]]},
  {common:"Western Kingbird", sci:"Tyrannus verticalis", zh:"西王霸鹟", family:"Tyrannidae", photos:[
    ["DSC00766","2026-09-12"],
    ["DSC00793","2026-09-12"],
    ["DSC00881","2026-09-12"],
    ["DSC00745","2026-09-12"]]},
  {common:"Eastern Wood-Pewee", sci:"Contopus virens", zh:"东绿霸鹟", family:"Tyrannidae", photos:[
    ["DSC00922","2026-09-12"],
    ["DSC00921","2026-09-12"],
    ["DSC00927","2026-09-12"]]},
  {common:"Horned Lark", sci:"Eremophila alpestris", zh:"角百灵", family:"Alaudidae", photos:[
    ["Horned_Lark_29","2025-11-29"],
    ["Horned_Lark_27","2025-11-29"],
    ["Horned_Lark_25","2025-11-29"],
    ["Horned_Lark_22","2025-11-29"],
    ["Horned_Lark_16","2025-11-29"],
    ["Horned_Lark_12","2025-11-29"],
    ["Horned_Lark_11","2025-11-29"],
    ["Horned_Lark_37","2025-11-29"]]},
  {common:"Golden-crowned Kinglet", sci:"Regulus satrapa", zh:"金冠戴菊", family:"Regulidae", photos:[
    ["DSC02533","2026-10-27"],
    ["DSC02534","2026-10-27"],
    ["DSC02681","2026-10-27"],
    ["DSC02448","2026-10-27"]]},
  {common:"Red-breasted Nuthatch", sci:"Sitta canadensis", zh:"红胸䴓", family:"Sittidae", photos:[
    ["DSC02170","2026-10-24"],
    ["DSC02155","2026-10-24"],
    ["DSC02160","2026-10-24"],
    ["DSC02164","2026-10-24"]]},
  {common:"White-breasted Nuthatch", sci:"Sitta carolinensis", zh:"白胸䴓", family:"Sittidae", photos:[
    ["DSC02303","2026-10-25"],
    ["DSC02308","2026-10-25"]]},
  {common:"Brown Creeper", sci:"Certhia americana", zh:"美洲旋木雀", family:"Certhiidae", photos:[
    ["DSC01903","2026-10-10"],
    ["DSC01924","2026-10-10"]]},
  {common:"Northern Mockingbird", sci:"Mimus polyglottos", zh:"小嘲鸫", family:"Mimidae", photos:[
    ["DSC00958","2026-09-12"],
    ["DSC00966","2026-09-12"]]},
  {common:"Hermit Thrush", sci:"Catharus guttatus", zh:"隐夜鸫", family:"Turdidae", photos:[
    ["DSC02917","2026-10-27"],
    ["DSC02877","2026-10-27"],
    ["DSC02944","2026-10-27"]]},
  {common:"White-throated Sparrow", sci:"Zonotrichia albicollis", zh:"白喉带鹀", family:"Passerellidae", photos:[
    ["DSC01824-wm","2026-10-10"]]},
  {common:"Song Sparrow", sci:"Melospiza melodia", zh:"歌带鹀", family:"Passerellidae", photos:[
    ["DSC02023-wm","2026-10-10"]]},
  {common:"Black-and-white Warbler", sci:"Mniotilta varia", zh:"黑白森莺", family:"Parulidae", photos:[
    ["DSC01833-wm","2026-10-10"],
    ["DSC01849-wm","2026-10-10"]]},
  {common:"Common Yellowthroat", sci:"Geothlypis trichas", zh:"黄喉地莺", family:"Parulidae", photos:[
    ["DSC01349","2026-09-30","Male"],
    ["DSC01374","2026-09-30","Male"],
    ["DSC01487","2026-09-30","Male"],
    ["DSC01524","2026-09-30","Male"],
    ["DSC00884","2026-09-12","Female"]]},
  {common:"Northern Parula", sci:"Setophaga americana", zh:"北森莺", family:"Parulidae", photos:[
    ["DSC00898","2026-09-12"],
    ["DSC01854","2026-10-10"],
    ["DSC01857","2026-10-10"]]},
  {common:"Yellow Warbler", sci:"Setophaga petechia", zh:"黄林莺", family:"Parulidae", photos:[
    ["DSC00931","2026-09-12"]]},
  {common:"Blue Grosbeak", sci:"Passerina caerulea", zh:"斑翅蓝彩鹀", family:"Cardinalidae", photos:[
    ["DSC01003","2026-09-12"],
    ["DSC01008","2026-09-12"],
    ["DSC01020","2026-09-12"]]}
]
};
