const ACEH = [
  "banda-aceh","sabang","langsa","lhokseumawe","subulussalam","aceh-besar","pidie","pidie-jaya","bireuen","aceh-utara","aceh-timur","aceh-tamiang","aceh-tengah","bener-meriah","gayo-lues","aceh-tenggara","aceh-jaya","aceh-barat","nagan-raya","aceh-barat-daya","aceh-selatan","simeulue","aceh-singkil","singkil","meulaboh","blangpidie","tapaktuan","sigli",
];
const SUMUT = [
  "medan","binjai","tebing-tinggi","pematang-siantar","tanjung-balai","sibolga","padang-sidempuan","gunungsitoli","deli-serdang","langkat","karo","simalungun","dairi","toba","toba-samosir","labuhanbatu","labuhan-batu","asahan","batu-bara","batubara","padang-lawas","padang-lawas-utara","labuhanbatu-selatan","labuhanbatu-utara","nias","nias-utara","nias-barat","nias-selatan","humbang-hasundutan","pakpak-bharat","samosir","serdang-bedagai","kota-pinang","rantau-prapat","kisaran","limapuluh","lima-puluh","perbaungan","berastagi","kabanjahe","belawan","tarutung","barus","sidikalang","dolok-sanggul","balige","parapat","panyabungan","kotanopan","muara-sipongi","siabu","mandailing-natal","natal","sibuhuan","sipirok","sarulla","siborongborong","sitorang","gunung-tua","batang-toru",
];
const SUMBAR = [
  "padang","bukittinggi","pariaman","solok","padang-panjang","payakumbuh","sawahlunto","pesisir-selatan","solok-selatan","dharmasraya","sijunjung","tanah-datar","padang-pariaman","agam","lima-puluh-kota","pasaman","pasaman-barat","pasaman-timur","kepulauan-mentawai","batusangkar","lubuk-basung","lubuk-sikaping","tapan","inderapura","indrapura","air-haji","painan","pariaman",
];
const RIAU = [
  "pekanbaru","dumai","kampar","rokan-hulu","rokan-hilir","bengkalis","siak","pelalawan","indragiri-hulu","indragiri-hilir","kuantan-singingi","kepulauan-meranti","duri","bagan-batu","ujung-batu","bangkinang","perawang","pasir-pengaraian","dalu-dalu","tembilahan","rengat","air-molek","belilas","pangkalan-kerinci","sorek","basrah","pranap","teluk-kuantan",
];
const KEPRI = [
  "batam","tanjung-pinang","bintan","karimun","lingga","natuna","kepulauan-anambas",
];
const JAMBI = [
  "jambi","sungai-penuh","muaro-jambi","batanghari","tebo","muara-tebo","bungo","muara-bungo","merangin","bangko","sarolangun","tanjung-jabung-barat","tanjung-jabung-timur","kerinci","rimbo-bujang","kuamang-kuning","singkut","pamenang","sungai-penuh",
];
const SUMSEL = [
  "palembang","prabumulih","lubuk-linggau","pagar-alam","ogan-komering-ilir","ogan-komering-ulu","ogan-komering-ulu-timur","ogan-komering-ulu-selatan","ogan-ilir","muara-enim","lahat","empat-lawang","penukal-abab-lematang-ilir","musi-rawas","musi-rawas-utara","banyuasin","musi-banyuasin","baturaja","tanjung-enim","martapura","sekayu",
];
const BENGKULU = [
  "bengkulu","bengkulu-utara","bengkulu-selatan","bengkulu-tengah","kaur","seluma","rejang-lebong","kepahiang","lebong","mukomuko","curup","manna",
];
const LAMPUNG = [
  "bandar-lampung","metro","lampung-selatan","lampung-tengah","lampung-utara","lampung-barat","lampung-timur","tanggamus","pesawaran","pringsewu","mesuji","tulang-bawang","tulang-bawang-barat","way-kanan","pesisir-barat","kalianda","kota-bumi",
];
const BABEL = [
  "pangkal-pinang","pangkalpinang","bangka","bangka-barat","bangka-tengah","bangka-selatan","belitung","belitung-timur","bangka-belitung",
];

const MAP = new Map<string, string>();
function add(list: string[], province: string) {
  for (const slug of list) MAP.set(slug, province);
}
add(ACEH, "Aceh");
add(SUMUT, "Sumatera Utara");
add(SUMBAR, "Sumatera Barat");
add(RIAU, "Riau");
add(KEPRI, "Kepulauan Riau");
add(JAMBI, "Jambi");
add(SUMSEL, "Sumatera Selatan");
add(BENGKULU, "Bengkulu");
add(LAMPUNG, "Lampung");
add(BABEL, "Kepulauan Bangka Belitung");

export function provinceOf(slugOrName: string) {
  const slug = slugOrName.toLowerCase().replace(/\s+/g, "-");
  return MAP.get(slug) ?? "Sumatera";
}
