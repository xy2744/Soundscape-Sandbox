const assetURL=p=>p;

// Scene and object definitions. Object IDs also name the PNG files.
const BACKGROUNDS = ["assets/backgrounds/forest.webp", "assets/backgrounds/beach.webp", "assets/backgrounds/garden.png","assets/backgrounds/meadow.png"];
const data=[{name:'Forest Retreat',items:['tree','bird','rain','cat','tent'],amb:'Forest music'},{name:'Quiet Shore',items:['cloud','seagull','palm','surf','fire'],amb:'Ocean music'},{name:'Zen Garden',items:['bamboo','garden_chime','koi','cicada','tea'],amb:'Garden music'},{name:'Golden Meadow',items:['scarecrow','windmill','sheep','meadow_wind','cow'],amb:'Meadow music'}];
const defs={cloud:['Cloud','Sea breeze',.28,'air'],surf:['Surf','Ocean waves',.30,'water'],cat:['Cat','Cat meow',.25,'land'],tent:['Tent','Canvas rustle',.25,'land'],bird:['Bird','Birdsong',.35,'bird'],tree:['Tree','Leaves',.30,'land'],chime:['Chime','Wind chimes',.28,'land'],rain:['Rain','Gentle rain',.35,'air'],owl:['Owl','Owl calls',.25,'bird'],seagull:['Seagull','Seagull calls',.30,'air'],palm:['Palm','Palm leaves',.30,'land'],fire:['Campfire','Fire crackle',.40,'land'],kite:['Kite','Wind flutter',.25,'air'],umbrella:['Umbrella','Canvas flutter',.25,'land']};
function objectSize(k){return ['tree','palm','umbrella'].includes(k)?112:['chime','rain'].includes(k)?94:76}
const phrases={cloud:'clouds to drift above me',surf:'waves to roll gently ashore',cat:'a little cat to keep me company',tent:'a cozy tent beneath the trees',bird:'birds to sing among the branches',tree:'leaves to whisper in the breeze',chime:'a gentle chime for the wind',rain:'a soft rain to wash over me',owl:'an owl to keep me company',seagull:'seagulls to call across the shore',palm:'palms to sway in the sea breeze',fire:'a little fire to keep the evening warm',kite:'a kite to dance in the wind',umbrella:'a quiet spot beneath an umbrella'};

// Independent forest toolbar and scene artwork; original files are preserved.
const forestAssets={tree:'01_tree',bird:'02_bird',rain:'03_rain',cat:'04_cat',tent:'05_tent'};
const forestWidths={tree:374,bird:77,cat:100,tent:197};
const beachAssets={cloud:'01_cloud',seagull:'02_seagull',palm:'03_palm',surf:'04_surf',fire:'05_campfire'};
const beachWidths={cloud:470,seagull:300,palm:287,surf:760,fire:146};
function spritePath(k){if(beachAssets[k])return 'assets/beach-sprites/'+beachAssets[k]+'.png';return forestAssets[k]?'assets/forest-sprites/'+forestAssets[k]+'.png':'assets/objects/'+k+'.png'}
function iconPath(k){if(beachAssets[k])return 'assets/beach-icons/'+beachAssets[k]+'_icon.png';return forestAssets[k]?'assets/icons/'+forestAssets[k]+'_icon.png':spritePath(k)}
function objectBounds(o){if(current===1&&o.k==='surf')return {x:0,y:H*.52,w:W,h:H*.15};if(current===1&&o.k==='seagull'){let w=beachWidths.seagull*W/1536;return {x:o.x*W-w/2,y:o.y*H-w*.48,w,h:w*.48}}if(current===1&&beachWidths[o.k]){let w=beachWidths[o.k]*W/1536,h=w*sprites[o.k].height/sprites[o.k].width;return {x:o.x*W-w/2,y:o.y*H-h,w,h}}let w=current===0&&forestWidths[o.k]?forestWidths[o.k]*W/1536:objectSize(o.k);let h=current===0&&forestWidths[o.k]?w*sprites[o.k].height/sprites[o.k].width:w;return {x:o.x*W-w/2,y:o.y*H-h,w,h}}

// Forest recording calibration: independent of the user-facing volume sliders.
const forestMixDefaults={amb:45,tree:40,bird:35,rain:28,cat:55,tent:12};
const forestSourceGain={amb:1,tree:2,bird:1,rain:1,cat:12,tent:0.5};
// Beach-only default mix and recording gain calibration.
const beachMixDefaults={amb:32,cloud:32,seagull:24,palm:16,surf:18,fire:18};
const beachSourceGain={amb:0.75,cloud:2.5,seagull:0.65,palm:3,surf:1.6,fire:0.55};


Object.assign(defs,{bamboo:['Bamboo','Bamboo water',.30,'land'],garden_chime:['Chime','Wind chimes',.25,'air'],koi:['Koi','Water sounds',.25,'water'],cicada:['Cicada','Cicadas',.20,'land'],tea:['Tea','Tea boiling',.25,'land']});
Object.assign(phrases,{bamboo:'a gentle bamboo fountain',garden_chime:'a chime in the breeze',koi:'koi in my pond',cicada:'the song of cicadas',tea:'a warm pot of tea'});
const gardenMixDefaults={amb:35,bamboo:30,garden_chime:25,koi:25,cicada:20,tea:25}; const gardenSourceGain={};

Object.assign(defs,{scarecrow:['Scarecrow','Scarecrow rustle',.25,'land'],windmill:['Windmill','Windmill',.25,'land'],sheep:['Sheep','Sheep calls',.25,'land'],meadow_wind:['Wind','Field breeze',.30,'air'],cow:['Cow','Cow calls',.25,'land']});
Object.assign(phrases,{scarecrow:'a scarecrow watching the fields',windmill:'a windmill turning in the breeze',sheep:'sheep grazing nearby',meadow_wind:'a gentle wind across the wheat',cow:'a cow resting in the meadow'});
const meadowMixDefaults={amb:35,scarecrow:25,windmill:25,sheep:25,meadow_wind:30,cow:25}; const meadowSourceGain={windmill:0.35,sheep:0.35,cow:0.35};

const newWidths={"bamboo": 213, "garden_chime": 87, "koi": 193, "cicada": 36, "tea": 136, "scarecrow": 91, "meadow_wind": 280, "windmill": 214, "cow": 115, "sheep": 69};
const newAnchors={"bamboo": [0.3251953125, 0.7502890173410405], "garden_chime": [0.8792317708333334, 0.49017341040462425], "koi": [0.51953125, 0.9109826589595376], "cicada": [0.2975260416666667, 0.4624277456647399], "tea": [0.9348958333333334, 0.6658959537572254], "scarecrow": [0.23307291666666666, 0.8715277777777778], "meadow_wind": [0.69140625, 0.24421296296296297], "windmill": [0.8365885416666666, 0.6053240740740741], "cow": [0.4908854166666667, 0.8715277777777778], "sheep": [0.7106119791666666, 0.8645833333333334]};
const newAssetScene=k=>data[2].items.includes(k)?"garden":data[3].items.includes(k)?"meadow":null;
const oldSpritePath=spritePath,oldIconPath=iconPath,oldObjectBounds=objectBounds;
spritePath=k=>newAssetScene(k)?`assets/${newAssetScene(k)}-sprites/${k}.png`:oldSpritePath(k);
iconPath=k=>newAssetScene(k)?`assets/${newAssetScene(k)}-icons/${k}.png`:oldIconPath(k);
objectBounds=o=>{if(current===3&&o.k==='meadow_wind')return {x:W*.22,y:H*.025,w:W*.36,h:H*.47};if(current<2)return oldObjectBounds(o);let w=newWidths[o.k]*W/1536,h=w*sprites[o.k].height/sprites[o.k].width;return {x:o.x*W-w/2,y:o.y*H-h,w,h}};
defs.meadow_wind[0]="Cloud";
