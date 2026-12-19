// Each line is a language and its expression of love.
const translations = `
English|I love you
Arabic|بحبك
Spanish|Te amo
French|Je t’aime
Italian|Ti amo
Portuguese|Eu te amo
German|Ich liebe dich
Dutch|Ik hou van je
Swedish|Jag älskar dig
Norwegian|Jeg elsker deg
Danish|Jeg elsker dig
Finnish|Rakastan sinua
Icelandic|Ég elska þig
Faroese|Eg elski teg
Polish|Kocham cię
Czech|Miluji tě
Slovak|Ľúbim ťa
Slovenian|Ljubim te
Croatian|Volim te
Bosnian|Volim te
Serbian|Волим те
Macedonian|Те сакам
Bulgarian|Обичам те
Romanian|Te iubesc
Hungarian|Szeretlek
Greek|Σ’ αγαπώ
Albanian|Të dua
Estonian|Ma armastan sind
Latvian|Es mīlu tevi
Lithuanian|Aš tave myliu
Irish|Tá grá agam duit
Scottish Gaelic|Tha gaol agam ort
Welsh|Rwy’n dy garu di
Breton|Me az kar
Basque|Maite zaitut
Catalan|T’estimo
Galician|Quérote
Corsican|Ti amu
Maltese|Inħobbok
Luxembourgish|Ech hunn dech gär
Frisian|Ik hâld fan dy
Latin|Te amo
Russian|Я тебя люблю
Ukrainian|Я тебе кохаю
Belarusian|Я цябе кахаю
Armenian|Ես քեզ սիրում եմ
Georgian|მე შენ მიყვარხარ
Turkish|Seni seviyorum
Azerbaijani|Mən səni sevirəm
Persian|دوستت دارم
Hebrew|אני אוהבת אותך
Kurdish|Ez ji te hez dikim
Yiddish|איך האָב דיך ליב
Kazakh|Мен сені жақсы көремін
Kyrgyz|Мен сени сүйөм
Uzbek|Men seni sevaman
Tajik|Ман туро дӯст медорам
Tatar|Мин сине яратам
Mongolian|Би чамд хайртай
Hindi|मैं तुमसे प्यार करता हूँ
Urdu|میں تم سے محبت کرتا ہوں
Bengali|আমি তোমাকে ভালোবাসি
Punjabi|ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ
Gujarati|હું તને પ્રેમ કરું છું
Marathi|माझं तुझ्यावर प्रेम आहे
Nepali|म तिमीलाई माया गर्छु
Sinhala|මම ඔයාට ආදරෙයි
Tamil|நான் உன்னை காதலிக்கிறேன்
Telugu|నేను నిన్ను ప్రేమిస్తున్నాను
Kannada|ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ
Malayalam|ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു
Odia|ମୁଁ ତୁମକୁ ଭଲ ପାଏ
Sanskrit|त्वयि स्निह्यामि
Chinese|我爱你
Chinese traditional|我愛你
Cantonese|我愛你
Japanese|愛してる
Korean|사랑해
Vietnamese|Anh yêu em
Thai|ฉันรักคุณ
Lao|ຂ້ອຍຮັກເຈົ້າ
Khmer|ខ្ញុំស្រឡាញ់អ្នក
Burmese|မင်းကိုချစ်တယ်
Indonesian|Aku cinta kamu
Malay|Saya cintakan awak
Tagalog|Mahal kita
Cebuano|Gihigugma tika
Ilocano|Ay-ayaten ka
Hmong|Kuv hlub koj
Javanese|Aku tresna karo kowe
Afrikaans|Ek is lief vir jou
Swahili|Nakupenda
Zulu|Ngiyakuthanda
Xhosa|Ndiyakuthanda
Shona|Ndinokuda
Somali|Waan ku jeclahay
Amharic|እወድሻለሁ
Hausa|Ina son ki
Yoruba|Mo nífẹ̀ẹ́ rẹ
Igbo|A hụrụ m gị n’anya
Twi|Me dɔ wo
Lingala|Nalingi yo
Kinyarwanda|Ndagukunda
Kirundi|Ndagukunda
Chichewa|Ndimakukonda
Luganda|Nkwagala
Sesotho|Kea u rata
Tswana|Ke a go rata
Malagasy|Tiako ianao
Oromo|Sin jaalladha
Wolof|Dama la bëgg
Haitian Creole|Mwen renmen w
Quechua|Qanta munani
Guarani|Rohayhu
Cherokee|ᎬᎨᏳᎯ
Navajo|Ayóó anííníshní
Nahuatl|Nimitztlazohtla
Greenlandic|Asavakkit
Hawaiian|Aloha wau iā ʻoe
Maori|Kei te aroha au ki a koe
Samoan|Ou te alofa ia te oe
Tongan|’Oku ou ’ofa atu kiate koe
Fijian|Au domoni iko
Tahitian|Ua here vau ia oe
Esperanto|Mi amas vin
Interlingua|Io te ama
Lojban|Mi do prami
Volapük|Löfob oli
`.trim().split('\n').map(line => {
  const [language, phrase] = line.split('|');
  return { language, phrase: phrase + ' Amany' };
});

const song = document.getElementById('song');
const status = document.getElementById('sound-status');
function updateSound() {
  document.body.classList.toggle('playing', !song.paused);
  status.textContent = song.paused ? 'Love song' : 'Love song playing';
}
function startSong() {
  const attempt = song.play();
  if (attempt) attempt.catch(() => updateSound());
}
song.addEventListener('play', updateSound);
song.addEventListener('pause', updateSound);
startSong();
// Browsers may require a first gesture before allowing audible playback.
for (const event of ['pointerdown', 'keydown', 'touchstart']) {
  document.addEventListener(event, () => { if (song.paused) startSong(); }, { passive: true });
}


document.getElementById('language-count').textContent = translations.length + ' languages of love';

