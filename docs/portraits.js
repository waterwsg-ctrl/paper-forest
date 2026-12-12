// Small cut-paper emblems for the cast. All shapes use a 64 x 64 viewBox.
const path=(d,fill)=>'<path fill="'+fill+'" d="'+d+'"/>';
const line=(d,stroke,w=1.7)=>'<path fill="none" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" d="'+d+'"/>';
const dot=(cx,cy,r,fill)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'"/>';
const ivory='#fff3cd',ink='#393328',pink='#e89a76',gold='#f7c54d';
function face(x,y,gap=7){
  return dot(x-gap,y,1.95,ink)+dot(x+gap,y,1.95,ink)
    +line('M'+(x-2.5)+' '+(y+5)+'q2.5 3 5 0',ink,1.4);
}
const traveler=
  path('M16 60Q17 45 30 44T49 60L29 63Z','#b6692a')+
  path('M17 59Q18 42 32 46L40 61Z',gold)+
  path('M37 49L52 46L59 52L51 52L53 57L37 54Z','#ae4432')+
  path('M9 37Q6 17 27 11Q51 6 54 32Q57 51 34 54Q12 55 9 37','#b87a2c')+
  path('M10 37Q6 16 29 12Q50 11 52 32L47 44L16 46Z','#edaa32')+
  path('M15 34Q14 24 32 23Q49 23 48 35Q49 50 32 50Q15 50 15 34','#ffdda7')+
  path('M14 34Q12 21 26 21L48 20L50 35L42 30L39 26L31 32L30 27L23 32L22 29Z','#69402d')+
  dot(20,41,2.9,pink)+dot(44,41,2.9,pink)+face(32,37,7.5)+
  path('M14 48Q31 54 48 47L47 54Q32 60 16 54Z','#cf4934')+
  path('M9 23L14 11L28 5L42 6L52 18L52 24Z','#dfa232')+
  path('M13 17L17 11L28 7L37 7L29 17Z','#ffdc68')+
  path('M8 18L50 15L57 23L5 27Z','#f7c449')+
  path('M7 24L56 20L57 24L5 27Z','#b26829')+
  path('M41 17Q39 6 53 2Q53 15 41 17','#537d44')+line('M40 18L49 8','#a7b565',1.45);
const envelope=
  path('M5 18L54 10L61 45L12 53Z','#bd8044')+
  path('M5 17L54 9L59 42L11 51Z','#f8dc93')+
  path('M11 50L28 27L58 42Z','#ffe7a8')+
  path('M5 17L34 36L54 9Z','#cf9255')+
  path('M5 16L33 32L54 9Z','#fff4d9')+
  dot(33,32,8,'#b34a32')+dot(33,31,6.7,'#dc6542')+
  path('M30 35Q28 28 37 27Q37 34 30 35',ivory);
const board=
  path('M26 5L35 4L39 60L29 61Z','#86502d')+
  path('M26 5L32 6L34 60L29 61Z','#b67741')+
  path('M4 18L48 13L62 23L51 35L6 40Z','#885336')+
  path('M3 16L48 11L61 21L50 32L6 37Z','#d6994f')+
  line('M8 19L44 15M13 32L44 29','#eeba70',1.5)+dot(12,25,2,'#795033')+
  line('M32 24L48 22M42 17L49 22L44 28',ivory,3.3)+
  path('M31 57Q15 57 12 44Q28 45 31 57M32 59Q36 43 54 43Q49 57 32 59','#6b904d');
const mushroom=
  path('M24 26Q24 42 19 52Q29 64 46 53L39 25Z','#c99b6a')+
  path('M24 29L37 30L43 53Q30 60 19 52Z','#ffecc5')+face(31,44,5)+
  path('M3 33Q7 8 29 6Q53 3 61 31Q36 46 3 33','#ac392a')+
  path('M3 32Q7 9 28 6Q46 4 54 25Q31 25 3 32','#e65b40')+
  dot(17,24,4.2,ivory)+dot(29,14,4.9,ivory)+dot(43,21,4,ivory)+dot(31,29,3.1,ivory)+dot(53,29,2.4,ivory)+
  path('M27 58Q16 45 9 51L16 59ZM35 58Q47 45 56 49L47 59Z','#658b4a');
const fox=
  path('M5 4L23 15L39 15L59 3L55 27L61 39L33 60L5 40L9 27Z','#b54b27')+
  path('M5 4L24 16L42 15L59 3L51 29L58 37L31 54L6 39L10 26Z','#e47736')+
  path('M11 11L22 20L13 24ZM54 10L43 19L52 24Z','#753c2e')+
  path('M9 29L29 15L42 16L33 47Z','#f69547')+
  path('M4 34Q19 31 32 46Q45 31 60 34L54 47L32 60L10 48Z',ivory)+
  dot(21,33,2.4,ink)+dot(43,33,2.4,ink)+
  path('M26 44Q32 41 38 44Q32 53 26 44',ink)+line('M27 51Q30 54 33 50Q35 53 38 50',ink,1.25);
const owl=
  path('M6 6L22 14L40 14L58 5L54 27Q66 55 34 60Q1 59 9 29Z','#694634')+
  path('M9 10L23 18L41 18L56 9L50 30L56 39Q43 57 31 57Q12 54 8 38L14 29Z','#9a6846')+
  path('M17 40Q32 32 47 40L42 55L31 59L21 54Z','#d7ab70')+
  line('M23 48l3 2 3-2m6 0 3 2 3-2m-12 5 3 2 3-2','#f7e3ab',2)+
  [20,44].map(x=>dot(x,31,12.5,ivory)+dot(x,31,7.3,'#a57135')+dot(x,31,5.2,ink)+dot(x-1.5,29,1.8,'white')).join('')+
  path('M27 38L32 34L37 38L32 45Z',gold);
const stump=
  path('M12 15L52 13L52 42L60 53L7 57L13 41Z','#9b643e')+
  path('M12 24L22 24L16 53L7 56ZM47 22L52 20L53 45L60 54L48 55Z','#774930')+
  path('M9 16C9 4 52 4 54 14C57 25 12 29 9 16','#eab776')+
  line('M17 16C17 10 47 10 47 15S18 21 17 16M26 15L37 15','#ba7d48')+
  path('M21 55Q17 30 32 29Q45 29 44 54Z','#472f22')+dot(29,41,1.8,gold)+dot(36,41,1.8,gold)+
  path('M25 57Q17 43 5 45Q7 55 25 57M40 56Q52 41 60 44Q57 56 40 56','#71994f');
function lamp(roof){
  return path('M28 6L32 1L36 6L36 14H28ZM13 26L51 26L46 51L36 53L36 61L28 61L28 53L17 51Z','#604631')+
    path('M17 26H47L43 48H21Z','#ffb93b')+path('M22 27L44 27L34 47H25Z','#ffde68')+
    path('M5 23L32 6L59 23L58 27L6 27Z',roof)+path('M5 23L32 6L26 23Z','#fff6bd55')+
    path('M32 26L34 33L43 36L35 38L32 47L29 38L22 36L29 34Z','#fffce2')+
    line('M8 24H56','#543c30',2.4);
}
function firefly(mom){
  const color=mom?'#6e5066':'#404439';
  return line('M28 21Q29 11 20 7M37 21Q36 11 45 7',color,2.2)+dot(20,7,2.5,color)+dot(45,7,2.5,color)+
    path('M32 37C14 14 0 22 4 35Q7 46 27 41C7 48 17 60 32 44C46 60 58 48 37 41Q61 47 60 31Q57 16 32 37',mom?'#e6d2ee':'#b3dfc6')+
    path('M27 39Q6 36 7 27Q8 19 27 39M37 39Q57 20 57 29Q54 37 37 39',ivory)+
    dot(32,46,13,'#d39628')+dot(32,45,11,'#ffdc44')+dot(32,46,6.4,'#fffbb2')+
    dot(32,26,13.6,color)+dot(27,26,2.45,ivory)+dot(37,26,2.45,ivory)+
    line('M30 31Q32 34 34 31',ivory,1.35)+
    (mom?dot(45,17,5,'#ec9d9a')+dot(50,12,4,'#e9a7a9')+dot(44,10,4,'#faaf9d')+dot(46,13,2.6,gold):'');
}
export const portraits={
  '小禾':['#39684d',traveler], '求助信':['#9d5039',envelope], '木路牌':['#815538',board],
  '红伞蘑菇':['#b04632',mushroom], '小狐狸':['#af4c25',fox], '猫头鹰婆婆':['#74543e',owl],
  '空树洞':['#6a6140',stump], '点点':['#346965',firefly(false)], '妈妈':['#795572',firefly(true)],
  '苔藓灯':['#55713e',lamp('#528259')], '松果灯':['#934731',lamp('#cb5a38')], '山坡灯':['#37636e',lamp('#417c7a')]
};
