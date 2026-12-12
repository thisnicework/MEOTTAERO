import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const isSupabaseConfigured = supabaseUrl && supabaseUrl !== 'your_supabase_project_url' && supabaseKey && supabaseKey !== 'your_supabase_anon_key';
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseKey) : null;

if (!isSupabaseConfigured) {
  console.log('Supabase credentials not configured. Falling back to local bookings.json storage.');
}

// Read JSON files dynamically in helper functions

// Define detailed projects (Empty, as MOTTAERO project files are replaced by event details)
const projectDetails = [];

// Helper to read and enrich students dynamically
function loadStudents() {
  const studentsRaw = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'students.json'), 'utf8'));
  return studentsRaw.map(s => {
    return {
      ...s,
      links: [
        { type: 'globe', text: `${s.id}.com`, url: '#' },
        { type: 'email', text: `${s.id}@mottaero.com`, url: `mailto:${s.id}@mottaero.com` }
      ]
    };
  });
}

// Helper to read semesters dynamically
function loadSemesters() {
  const semestersRaw = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'semesters.json'), 'utf8'));
  return semestersRaw.map(sem => {
    if (sem.id === 'underwater-camp') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p class="bold" style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-high);">Underwater Camp</p>
            <p class="bold" style="margin-bottom: 1.25rem; font-size: 0.95rem; line-height: 1.6;">
              물속에서 듣는 소리
            </p>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.6;">
              벽에 흔들리는 물결을 바라보고,<br>
              먹먹하게 울리는 소리 사이로 귀를 기울이고,<br>
              느리게 헤엄치는 물고기 옆에서<br>
              물속의 음악을 듣습니다
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Open at</p>
            <p style="margin-bottom: 1rem;">12.13 (일) PM 4:00 – 5:10</p>

            <p class="bold" style="color: var(--color-high);">✪ Location</p>
            <p style="margin-bottom: 1.5rem;">📍 다농마트 3층 (경기도 안산시 단원구 예술대학로 18)</p>

            <p class="bold" style="color: var(--color-high);">✪ DJ</p>
            <p style="margin-bottom: 1rem;">
              Jang Pyeonghwa <a href="https://instagram.com/jang_peace" target="_blank" rel="noopener noreferrer">@jang_peace</a>
            </p>

            <p class="bold" style="color: var(--color-high);">✪ DIY MIDI Controller</p>
            <p style="margin-bottom: 1rem;">
              Cha Jaeyoon <a href="https://instagram.com/oowaeg" target="_blank" rel="noopener noreferrer">@oowaeg</a>
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Fish Tank Installation</p>
            <p style="margin-bottom: 1.5rem;">
              Ahn Hyunjun <a href="https://instagram.com/thisnicework" target="_blank" rel="noopener noreferrer">@thisnicework</a>
            </p>
          </div>
        `
      };
    }
    if (sem.id === 'sunset-camp') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p class="bold" style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-high);">Sunset Camp</p>
            <p class="bold" style="margin-bottom: 1.25rem; font-size: 0.95rem; line-height: 1.6;">
              노을빛이 번지는 곳에서 올해의 마지막 인사를 전합니다
            </p>
            <p style="margin-bottom: 1.25rem; font-size: 0.95rem; line-height: 1.6;">
              모든 게 마무리되는 것 같은 기분이 드는 겨울에<br>
              라이브 앰비언트 음악과 함께 이 계절을 느끼고, 걷고, 쉬어 가세요
            </p>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.6;">
              가만히 앉아 기타 소리를 듣고,<br>
              말하고 싶었던 진심을 전하고,<br>
              털어내고 싶은 말은 갈아 버리고,<br>
              누군가의 품이 필요하면 안아 주는 공간
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Open at</p>
            <p style="margin-bottom: 1rem;">12.10 (목) PM 8:30 – 10:00</p>

            <p class="bold" style="color: var(--color-high);">✪ Location</p>
            <p style="margin-bottom: 1.5rem;">📍 아텍 301</p>

            <div style="margin-top: 1.5rem; margin-bottom: 1.5rem;">
              <button type="button" class="submit-btn bold" disabled style="display: block; width: 100%; box-sizing: border-box;">
                Sunset Camp 신청하기 (신청 마감)
              </button>
            </div>

            <p class="bold" style="color: var(--color-high);">✪ Ambient Live Music</p>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
              안형진 <a href="https://instagram.com/98.0811" target="_blank" rel="noopener noreferrer">@98.0811</a><br>
              신원준 <a href="https://instagram.com/ciaxsopos" target="_blank" rel="noopener noreferrer">@ciaxsopos</a>
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Sound Engineer</p>
            <p style="margin-bottom: 1rem;">
              서우림 <a href="https://instagram.com/al_pha_pha_" target="_blank" rel="noopener noreferrer">@al_pha_pha_</a>
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Sunset</p>
            <p style="margin-bottom: 1rem;">
              박재욱 <a href="https://instagram.com/pju02" target="_blank" rel="noopener noreferrer">@pju02</a>
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Performer</p>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
              고희원 <a href="https://instagram.com/hlwon" target="_blank" rel="noopener noreferrer">@hlwon</a><br>
              김예인 <a href="https://instagram.com/vpdls.7el" target="_blank" rel="noopener noreferrer">@vpdls.7el</a><br>
              박가은 <a href="https://instagram.com/gaexxn" target="_blank" rel="noopener noreferrer">@gaexxn</a><br>
              박경민 <a href="https://instagram.com/worldno1idol" target="_blank" rel="noopener noreferrer">@worldno1idol</a><br>
              정진영 <a href="https://instagram.com/yddeenn" target="_blank" rel="noopener noreferrer">@yddeenn</a>
            </p>

            <p class="bold" style="color: var(--color-high);">✪ Visual Design</p>
            <p style="margin-bottom: 1.5rem;">
              고다선 <a href="https://instagram.com/ko_dasun" target="_blank" rel="noopener noreferrer">@ko_dasun</a>
            </p>
          </div>
        `
      };
    }
    if (sem.id === 'dance-marathon') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p class="bold" style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-high);">DANCE MARATHON</p>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.6;">
              8시간, 논스톱 춤판이 열린다.<br>
              누구나 주인공이 되고, 누구도 탓하지 않는 자유롭고 평등한 무대<br>
              오늘 하루, '가장 긴 춤의 레이스'에 함께하라!
            </p>
            
            <p class="bold" style="color: var(--color-high);">✪ 일시</p>
            <p style="margin-bottom: 1rem;">🕟 2026.09.19(수) 11:00 ~ 19:00 (소요시간 480분)</p>
            
            <p class="bold" style="color: var(--color-high);">✪ 장소</p>
            <p style="margin-bottom: 1rem;">📍 서울무용창작센터</p>
            
            <p class="bold" style="color: var(--color-high);">✪ 티켓 / 관람안내</p>
            <p style="margin-bottom: 1rem; line-height: 1.5;">
              • 티켓가격 : 전석 무료<br>
              • 관람연령 : 전체관람가
            </p>

            <div style="margin-top: 1.5rem; margin-bottom: 1.5rem;">
              <button type="button" class="submit-btn bold" disabled style="display: block; width: 100%; box-sizing: border-box;">
                댄스 마라톤 신청하기 (신청 마감)
              </button>
            </div>

            <div style="margin-top: 1.5rem; margin-bottom: 1.5rem; line-height: 1.6; font-size: 0.95rem;">
              <p style="margin-bottom: 1rem; font-weight: bold; color: var(--color-fg);">공연과 파티, 그 사이에서 펼쳐지는 움직임의 도전.</p>
              <p style="margin-bottom: 1rem;">
                &lt;댄스 마라톤&gt;은 춤을 사랑하는 사람들이 한 공간에 모여 하루를 함께 만들어가는 오픈 플로어 프로그램이다.
              </p>
              <p style="margin-bottom: 1rem;">
                공개 모집을 통해 선정된 참가자들이 릴레이처럼 춤을 이어가고, 음악과 움직임은 새로운 만남을 만들어낸다.<br>
                발레, 현대무용, 한국무용, 스트릿댄스 등 장르와 형식의 구분 없이 각자의 방식으로 참여한 몸들은 하루 동안 하나의 풍경을 이룬다.
              </p>
              <p style="margin-bottom: 1rem;">
                누군가는 무대에 오르고, 누군가는 춤을 지켜본다.
              </p>
              <p style="margin-bottom: 1rem;">
                관객과 참가자, 공연과 파티의 경계를 넘나드는 시간. 춤은 무대 위 작품을 넘어 함께 경험하고 나누는 축제가 된다.
              </p>
              <p style="margin-bottom: 1rem; font-weight: bold; color: var(--color-high);">
                하루 동안 이어지는 가장 긴 춤의 레이스. 댄스 마라톤.
              </p>
            </div>
          </div>
        `
      };
    }
    if (sem.id === '다놀다농') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p class="bold" style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-high);">&lt;다놀다농&gt; 댄스파티</p>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem;">멋대로 X 다농마트 다같이 놀자 다농 한바퀴~ 💃🏿🪩🕺🏿</p>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.6;">
              춤과 음악을 중심으로 자유롭게 감각을 경험하고 머물 수 있는 로컬 기반 문화 프로젝트 &lt;다놀다농&gt;에서 음악·움직임·휴식·파티 문화를 보다 가볍고 열린 방식으로 즐길 분들을 모집합니다!
            </p>
            
            <p class="bold" style="color: var(--color-high);">✪ 모집 대상</p>
            <p style="margin-bottom: 1rem;">10대 - 60대 지역주민</p>
            
            <p class="bold" style="color: var(--color-high);">✪ 모집 기간</p>
            <p style="margin-bottom: 1rem;">2026. 07. 20 ~ 08. 06</p>
            
            <p class="bold" style="color: var(--color-high);">✪ 장소</p>
            <p style="margin-bottom: 1rem;">📍 다농마트 7층 아마리스 (경기도 안산시 단원구 예술대학로 18)</p>
            
            <p class="bold" style="color: var(--color-high);">✪ 프로그램</p>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
              <strong>1. 하우스댄스 워크숍</strong> (7.24 ~ 7.25 / 19시~21시)<br>
              &nbsp;&nbsp;- 하우스 댄스 기본기 익히기, 간단한 안무 배우기, 영상 촬영<br>
              <strong>2. 파티댄스 워크숍</strong> (7.31 ~ 8.01 / 19시~21시)<br>
              &nbsp;&nbsp;- 파티댄스 기본기 익히기, 간단한 안무 배우기, 몸풀기, 영상 촬영<br>
              <strong>3. 댄스파티</strong> (8.07 / 19시~21시)<br>
              &nbsp;&nbsp;- DJ의 음악을 들으며 다함께 즐기기, 쇼케이스 공연
            </p>
            
            <p class="bold" style="color: var(--color-high);">⚑ ENTRY FEE</p>
            <p style="margin-bottom: 1.5rem; line-height: 1.5;">
              • 참가비는 당일 현장에서 음료 1잔을 구매해주시면 됩니다.
            </p>
            
            <p class="bold" style="color: var(--color-high);">✪ 문의</p>
            <p style="margin-bottom: 1.5rem;">📞 <a href="tel:010-2692-8501">010-2692-8501</a></p>
          </div>
        `
      };
    }
    if (sem.id === 'the-sia-vol-2') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p class="bold" style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--color-high);">THE SIA Vol.2</p>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem;">⊛ OPENSTYLE LIVE BAND 1on1 BATTLE</p>
            
            <p class="bold" style="margin-top: 1rem; color: var(--color-high);">✪ DATE</p>
            <p style="margin-bottom: 1rem;">🕟 2026.08.29 (SAT) 2PM</p>
            
            <p class="bold" style="color: var(--color-high);">✪ LOCATION</p>
            <p style="margin-bottom: 1rem;">📍 서울예술대학교 (경기도 안산시 단원구 예술대학로 171)</p>
            
            <p class="bold" style="color: var(--color-high);">✪ JUDGE</p>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
              MARIO <a href="https://instagram.com/supa_soul_m" target="_blank" rel="noopener noreferrer">@supa_soul_m</a><br>
              LOCKER HWA <a href="https://instagram.com/lockerhwa" target="_blank" rel="noopener noreferrer">@lockerhwa</a><br>
              JEEM <a href="https://instagram.com/masterpiece_jeem" target="_blank" rel="noopener noreferrer">@masterpiece_jeem</a>
            </p>
            
            <p class="bold" style="color: var(--color-high);">✪ BATTLE GUEST</p>
            <p style="margin-bottom: 1rem;">REXKANG <a href="https://instagram.com/rexkang_" target="_blank" rel="noopener noreferrer">@rexkang_</a></p>
            
            <p class="bold" style="color: var(--color-high);">✪ DJ</p>
            <p style="margin-bottom: 1rem;">DAEUN <a href="https://instagram.com/t0r1nsight" target="_blank" rel="noopener noreferrer">@t0r1nsight</a></p>
            
            <p class="bold" style="color: var(--color-high);">✪ MC</p>
            <p style="margin-bottom: 1rem;">JINYOUNG <a href="https://instagram.com/yddeenn" target="_blank" rel="noopener noreferrer">@yddeenn</a></p>
            
            <p class="bold" style="color: var(--color-high);">✪ BAND</p>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
              WOO YECHAN <a href="https://instagram.com/723wixx" target="_blank" rel="noopener noreferrer">@723wixx</a><br>
              NAM JEONGHYO <a href="https://instagram.com/namechloeee" target="_blank" rel="noopener noreferrer">@namechloeee</a><br>
              AN BOEUN <a href="https://instagram.com/bonninnop" target="_blank" rel="noopener noreferrer">@bonninnop</a><br>
              YU JIHOON <a href="https://instagram.com/uzhhuzh" target="_blank" rel="noopener noreferrer">@uzhhuzh</a>
            </p>
            
            <p class="bold" style="color: var(--color-high);">✪ VOCAL</p>
            <p style="margin-bottom: 1.5rem; line-height: 1.6;">
              WZN <a href="https://instagram.com/wznszn" target="_blank" rel="noopener noreferrer">@wznszn</a><br>
              SOYOUNG <a href="https://instagram.com/ssoyoungkwak" target="_blank" rel="noopener noreferrer">@ssoyoungkwak</a><br>
              AHN HYUNGJIN <a href="https://instagram.com/98.0811" target="_blank" rel="noopener noreferrer">@98.0811</a>
            </p>
            
            <p class="bold" style="color: var(--color-high);">⚑ ENTRY FEE</p>
            <p style="margin-bottom: 1rem; line-height: 1.5;">
              • 얼리버드예매 (07.20 ~ 07.30)<br>
              &nbsp;&nbsp;참가비 30,000₩ / 관람비 25,000₩<br>
              • 일반예매 (07.30 ~ 08.26)<br>
              &nbsp;&nbsp;참가비 35,000₩ / 관람비 30,000₩<br>
              • 당일 현장 접수 가능<br>
              &nbsp;&nbsp;참가비 38,000₩ / 관람비 30,000₩
            </p>

            <p class="bold" style="color: var(--color-high);">✪ BANK ACCOUNT</p>
            <p style="margin-bottom: 1rem;">토스뱅크 1001-4431-9159 (장선휘)</p>

            <p class="small" style="font-size: 0.85em; opacity: 0.85; line-height: 1.4; margin-bottom: 1.5rem;">
              ⋆ 비수도권에서 오시는 참가자 및 관람자 분들께는 5,000원 할인이 진행됩니다.<br>
              ⋆ 환불 및 양도는 행사 7일 전까지만 가능합니다.
            </p>
          </div>
        `
      };
    }
    if (sem.id === '춤출자유vol-2') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p>학기도 끝나가는데 다시 한번 같이 춤추자 ! 이번엔 진짜 마지막처럼 놀자 ! 매일 밥만 먹던 학식당에서 오늘 밤만큼은 불빛과 음악이 뒤섞입니다.</p>
            <br>
            <p class="bold">FUNK & SOUL PARTY &lt;춤 출 자유 vol.2&gt;</p>
            <p>익숙한 공간이 낯설게 반짝이는 밤, 각자 마음 가는 대로 움직일 시간</p>
            <br>
            <p><strong>DATE:</strong> 2026.06.02 (TUE) 9PM</p>
            <p><strong>LOCATION:</strong> 서울예술대학교 지원동 학식당</p>
            <br>
            <p><strong>DJ:</strong> DAEUN <a href="https://instagram.com/t0r1nsight" target="_blank" rel="noopener noreferrer">@t0r1nsight</a> with <a href="https://instagram.com/98.0811" target="_blank" rel="noopener noreferrer">@98.0811</a> / UIHWA <a href="https://instagram.com/_h_wai" target="_blank" rel="noopener noreferrer">@_h_wai</a></p>
            <br>
            <p class="bold">SHOWCASE</p>
            <p><strong>대희와 가람:</strong> 김대희 <a href="https://instagram.com/daehyi__" target="_blank" rel="noopener noreferrer">@daehyi__</a>, 김가람 <a href="https://instagram.com/__r.am_" target="_blank" rel="noopener noreferrer">@__r.am_</a></p>
            <p><strong>SIA Waackers:</strong> <a href="https://instagram.com/inkayyka" target="_blank" rel="noopener noreferrer">@inkayyka</a>, <a href="https://instagram.com/mseunghy" target="_blank" rel="noopener noreferrer">@mseunghy</a>, <a href="https://instagram.com/seoyoungiin" target="_blank" rel="noopener noreferrer">@seoyoungiin</a>, <a href="https://instagram.com/liimeumvin" target="_blank" rel="noopener noreferrer">@liimeumvin</a>, <a href="https://instagram.com/dltpdus3_" target="_blank" rel="noopener noreferrer">@dltpdus3_</a>, <a href="https://instagram.com/heathe.r" target="_blank" rel="noopener noreferrer">@heathe.r</a>, <a href="https://instagram.com/geungjxng" target="_blank" rel="noopener noreferrer">@geungjxng</a>, <a href="https://instagram.com/1msound" target="_blank" rel="noopener noreferrer">@1msound</a>, <a href="https://instagram.com/sssimuri" target="_blank" rel="noopener noreferrer">@sssimuri</a></p>
            <p><strong>SIA Unlimited:</strong> <a href="https://instagram.com/troydi__ulmtd" target="_blank" rel="noopener noreferrer">@troydi__ulmtd</a>, <a href="https://instagram.com/c_s__lee_" target="_blank" rel="noopener noreferrer">@c_s__lee_</a>, <a href="https://instagram.com/dlm0teo_" target="_blank" rel="noopener noreferrer">@dlm0teo_</a></p>
            <br>
            <p>Presented by <a href="https://instagram.com/meottaero__" target="_blank" rel="noopener noreferrer">@meottaero__</a></p>
            <p class="small" style="font-size: 0.85em; opacity: 0.8;">
              <a href="https://instagram.com/__jon_ji" target="_blank" rel="noopener noreferrer">@__jon_ji</a>, 
              <a href="https://instagram.com/rock.bawe" target="_blank" rel="noopener noreferrer">@rock.bawe</a>, 
              <a href="https://instagram.com/thisnicework" target="_blank" rel="noopener noreferrer">@thisnicework</a>, 
              <a href="https://instagram.com/t0r1nsight" target="_blank" rel="noopener noreferrer">@t0r1nsight</a>, 
              <a href="https://instagram.com/98.0811" target="_blank" rel="noopener noreferrer">@98.0811</a>, 
              <a href="https://instagram.com/jang_peace" target="_blank" rel="noopener noreferrer">@jang_peace</a>, 
              <a href="https://instagram.com/hvv1ni" target="_blank" rel="noopener noreferrer">@hvv1ni</a>, 
              <a href="https://instagram.com/ye0min" target="_blank" rel="noopener noreferrer">@ye0min</a>
            </p>
          </div>
        `
      };
    }
    if (sem.id === '춤출자유vol-1') {
      return {
        ...sem,
        description: `
          <div class="project-text" style="max-width: 480px; margin-bottom: 2rem;">
            <p>수업 듣지말고 그냥 놀자.. 근데 쨀 수는 없으니깐.. 몰래 수업 끝나고 같이 춤추자 ! 싫으면 오지말고 재밌어 할 만한 사람만 부를려니까..</p>
            <p>어두운 라동 106, 70–80’s 펑크와 디스코가 뒤섞인 밤이 시작됩니다. 반짝이는 미러볼 아래, 멋대로 움직이는 자유.</p>
            <br>
            <p class="bold">meottaero 첫 번째 파티 &lt;춤 출 자유&gt;</p>
            <p>틀어놓은 음악 위에서 각자 다른 방식으로 반짝일 시간</p>
            <br>
            <p><strong>DATE:</strong> 2026.03.31 (TUE) 9PM</p>
            <p><strong>LOCATION:</strong> 서울예술대학교 라동 106호</p>
            <br>
            <p><strong>DJ:</strong> <a href="https://instagram.com/t0r1nsight" target="_blank" rel="noopener noreferrer">@t0r1nsight</a>, <a href="https://instagram.com/dearcoralinee" target="_blank" rel="noopener noreferrer">@dearcoralinee</a></p>
            <br>
            <p class="bold">SHOWCASE</p>
            <p><strong>SIA TUTTING:</strong> <a href="https://instagram.com/hachi_y_" target="_blank" rel="noopener noreferrer">@hachi_y_</a>, <a href="https://instagram.com/jseuki_" target="_blank" rel="noopener noreferrer">@jseuki_</a></p>
            <p><strong>ISSEORA:</strong> <a href="https://instagram.com/rishaat__" target="_blank" rel="noopener noreferrer">@rishaat__</a>, <a href="https://instagram.com/suuak_" target="_blank" rel="noopener noreferrer">@suuak_</a>, <a href="https://instagram.com/elfklm__" target="_blank" rel="noopener noreferrer">@elfklm__</a>, <a href="https://instagram.com/x_unseo" target="_blank" rel="noopener noreferrer">@x_unseo</a></p>
            <p><strong>SIA HOUSE:</strong> <a href="https://instagram.com/0xuxiii" target="_blank" rel="noopener noreferrer">@0xuxiii</a>, <a href="https://instagram.com/xzxz_sy" target="_blank" rel="noopener noreferrer">@xzxz_sy</a>, <a href="https://instagram.com/troydi__ulmtd" target="_blank" rel="noopener noreferrer">@troydi__ulmtd</a>, <a href="https://instagram.com/xdpfla" target="_blank" rel="noopener noreferrer">@xdpfla</a>, <a href="https://instagram.com/taekyung.sss" target="_blank" rel="noopener noreferrer">@taekyung.sss</a>, <a href="https://instagram.com/c_s__lee_" target="_blank" rel="noopener noreferrer">@c_s__lee_</a>, <a href="https://instagram.com/obvlque" target="_blank" rel="noopener noreferrer">@obvlque</a>, <a href="https://instagram.com/dlm0teo_" target="_blank" rel="noopener noreferrer">@dlm0teo_</a>, <a href="https://instagram.com/aaarxxm" target="_blank" rel="noopener noreferrer">@aaarxxm</a></p>
            <br>
            <p>Presented by <a href="https://instagram.com/meottaero__" target="_blank" rel="noopener noreferrer">@meottaero__</a></p>
            <p class="small" style="font-size: 0.85em; opacity: 0.8;">
              <a href="https://instagram.com/__jon_ji" target="_blank" rel="noopener noreferrer">@__jon_ji</a>, 
              <a href="https://instagram.com/rock.bawe" target="_blank" rel="noopener noreferrer">@rock.bawe</a>, 
              <a href="https://instagram.com/thisnicework" target="_blank" rel="noopener noreferrer">@thisnicework</a>, 
              <a href="https://instagram.com/t0r1nsight" target="_blank" rel="noopener noreferrer">@t0r1nsight</a>, 
              <a href="https://instagram.com/98.0811" target="_blank" rel="noopener noreferrer">@98.0811</a>
            </p>
          </div>
        `
      };
    }
    return sem;
  });
}

// Helper queries
export function getStudents() {
  return loadStudents();
}

export function getStudent(id) {
  return loadStudents().find(s => s.id === id);
}

export function getSemesters() {
  return loadSemesters();
}

export function getSemester(id) {
  return loadSemesters().find(sem => sem.id === id);
}

export function getProjects() {
  return projectDetails;
}

export function getProjectsBySemester(semesterId) {
  return projectDetails.filter(p => p.semesterId === semesterId);
}

export function getProjectsByStudent(studentId) {
  return projectDetails.filter(p => p.studentId === studentId);
}

export function getProjectBySlug(studentId, slug) {
  return projectDetails.find(p => p.studentId === studentId && p.slug === slug);
}

export function getRandomProject() {
  const index = Math.floor(Math.random() * projectDetails.length);
  return projectDetails[index];
}

// Booking storage helpers
const BOOKINGS_FILE = path.resolve(__dirname, 'bookings.json');

export async function getBookings() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        const filteredData = data.filter(b => b.code !== '__SYSTEM_CONFIG_CAPACITIES__');
        return filteredData.map(b => {
          let paymentConfirmed = b.payment_confirmed || false;
          let smsSent = b.sms_sent || false;
          let studentId = b.student_id || '';
          
          // Parse metadata appended to student_id if present
          if (studentId.includes(' || [PAID:')) {
            const parts = studentId.split(' || [PAID:');
            studentId = parts[0];
            const metaStr = parts[1]; // e.g. "true,SMS:false]" or "false,SMS:true]"
            const paidMatch = metaStr.match(/^([^,]+)/);
            const smsMatch = metaStr.match(/SMS:([^\]]+)/);
            paymentConfirmed = paidMatch ? paidMatch[1] === 'true' : false;
            smsSent = smsMatch ? smsMatch[1] === 'true' : false;
          }
          
          return {
            code: b.code,
            name: b.name,
            studentId: studentId,
            phone: b.phone,
            tickets: b.tickets,
            createdAt: b.created_at,
            paymentConfirmed: paymentConfirmed,
            smsSent: smsSent
          };
        });
      }
    } catch (e) {
      console.error('Supabase getBookings failed, falling back to local storage:', e);
    }
  }

  // Fallback to local JSON
  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2), 'utf8');
  }
  try {
    const localBookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf8'));
    return localBookings.filter(b => b.code !== '__SYSTEM_CONFIG_CAPACITIES__');
  } catch (e) {
    return [];
  }
}

export async function saveBooking(booking) {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const bookingCode = `MTR-${dateStr}-${randomSuffix}`;
  const ticketsCount = parseInt(booking.tickets, 10) || 1;

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .insert([{
          code: bookingCode,
          name: booking.name,
          student_id: booking.studentId,
          phone: booking.phone,
          tickets: ticketsCount
        }])
        .select();

      if (!error && data && data.length > 0) {
        const b = data[0];
        return {
          code: b.code,
          name: b.name,
          studentId: b.student_id,
          phone: b.phone,
          tickets: b.tickets,
          createdAt: b.created_at,
          paymentConfirmed: b.payment_confirmed || false,
          smsSent: b.sms_sent || false
        };
      }
    } catch (e) {
      console.error('Supabase saveBooking failed, falling back to local storage:', e);
    }
  }

  // Fallback to local JSON
  const bookings = await getBookings();
  const newBooking = {
    code: bookingCode,
    name: booking.name,
    studentId: booking.studentId,
    phone: booking.phone,
    tickets: ticketsCount,
    createdAt: new Date().toISOString(),
    paymentConfirmed: false,
    smsSent: false
  };

  bookings.push(newBooking);
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf8');
  return newBooking;
}

export async function deleteBooking(code) {
  if (supabase) {
    try {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('code', code);

      if (!error) {
        return true;
      }
    } catch (e) {
      console.error('Supabase deleteBooking failed, falling back to local storage:', e);
    }
  }

  // Fallback to local JSON
  const bookings = await getBookings();
  const updatedBookings = bookings.filter(b => b.code !== code);
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(updatedBookings, null, 2), 'utf8');
  return bookings.length !== updatedBookings.length;
}

export async function updateBookingStatus(code, updates) {
  const { paymentConfirmed, smsSent } = updates;
  
  // Find current booking first to get its current clean studentId
  const bookings = await getBookings();
  const booking = bookings.find(b => b.code === code);
  if (!booking) return false;
  
  const cleanStudentId = booking.studentId;
  const newStudentIdWithMeta = `${cleanStudentId} || [PAID:${paymentConfirmed},SMS:${smsSent}]`;
  
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .update({
          student_id: newStudentIdWithMeta
        })
        .eq('code', code)
        .select();

      if (!error && data && data.length > 0) {
        // Also update local JSON cache safely
        const bookingIndex = bookings.findIndex(b => b.code === code);
        if (bookingIndex !== -1) {
          bookings[bookingIndex].paymentConfirmed = paymentConfirmed;
          bookings[bookingIndex].smsSent = smsSent;
          try {
            fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf8');
          } catch (writeErr) {
            console.warn('Failed to write local bookings.json cache (expected in serverless/Vercel):', writeErr);
          }
        }
        return true;
      }
    } catch (e) {
      console.error('Supabase updateBookingStatus failed:', e);
    }
  }

  // Fallback to local JSON
  const bookingIndex = bookings.findIndex(b => b.code === code);
  if (bookingIndex !== -1) {
    bookings[bookingIndex].paymentConfirmed = paymentConfirmed;
    bookings[bookingIndex].smsSent = smsSent;
    try {
      fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf8');
    } catch (writeErr) {
      console.warn('Failed to write local bookings.json fallback:', writeErr);
    }
    return true;
  }
  return false;
}

export async function getCapacities() {
  // 1. Try to load from Supabase
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('code', '__SYSTEM_CONFIG_CAPACITIES__');
      
      if (!error && data && data.length > 0) {
        try {
          return JSON.parse(data[0].student_id);
        } catch (parseErr) {
          console.error('Failed to parse capacities JSON from Supabase:', parseErr);
        }
      }
    } catch (e) {
      console.error('Failed to load capacities from Supabase:', e);
    }
  }

  // 2. Fallback to local config file
  const filePath = path.resolve(__dirname, 'capacity_config.json');
  if (!fs.existsSync(filePath)) {
    const defaults = {
      "the-sia-vol-2": 150,
      "다놀다농": 50
    };
    try {
      fs.writeFileSync(filePath, JSON.stringify(defaults, null, 2), 'utf8');
    } catch (e) {
      // Ignore
    }
    return defaults;
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    console.error('Error reading capacity_config.json:', e);
    return {
      "the-sia-vol-2": 150,
      "다놀다농": 50
    };
  }
}

export async function saveCapacities(capacities) {
  // 1. Try to save to Supabase using a special row in bookings
  if (supabase) {
    try {
      const { data: existing, error: selectErr } = await supabase
        .from('bookings')
        .select('code')
        .eq('code', '__SYSTEM_CONFIG_CAPACITIES__');
      
      if (!selectErr) {
        if (existing && existing.length > 0) {
          // Update
          await supabase
            .from('bookings')
            .update({
              student_id: JSON.stringify(capacities),
              name: 'THE SIA & 다놀다농 Capacities',
              phone: '000-0000-0000',
              tickets: 0
            })
            .eq('code', '__SYSTEM_CONFIG_CAPACITIES__');
        } else {
          // Insert
          await supabase
            .from('bookings')
            .insert([{
              code: '__SYSTEM_CONFIG_CAPACITIES__',
              name: 'THE SIA & 다놀다농 Capacities',
              student_id: JSON.stringify(capacities),
              phone: '000-0000-0000',
              tickets: 0
            }]);
        }
      }
    } catch (e) {
      console.error('Error saving capacities to Supabase:', e);
    }
  }

  // 2. Also save to local JSON file as a cache/fallback
  const filePath = path.resolve(__dirname, 'capacity_config.json');
  try {
    fs.writeFileSync(filePath, JSON.stringify(capacities, null, 2), 'utf8');
  } catch (e) {
    console.warn('Failed to write local capacity_config.json (expected in serverless/Vercel):', e);
  }
  return true;
}

export async function uploadBoothPhoto(fileName, buffer) {
  if (!supabase) return { success: false, error: 'Supabase not configured' };
  try {
    const { data, error } = await supabase.storage
      .from('booth')
      .upload(fileName, buffer, {
        contentType: 'image/jpeg',
        upsert: false
      });
    if (error) {
      // If bucket does not exist, try creating it and retry upload
      if (error.message && error.message.includes('Bucket not found')) {
        await supabase.storage.createBucket('booth', { public: true });
        const retry = await supabase.storage
          .from('booth')
          .upload(fileName, buffer, {
            contentType: 'image/jpeg',
            upsert: false
          });
        if (retry.error) throw retry.error;
        return { success: true, path: retry.data.path };
      }
      throw error;
    }
    return { success: true, path: data.path };
  } catch (err) {
    console.error('Supabase storage upload error:', err);
    return { success: false, error: err.message };
  }
}

export async function uploadSidanceVideo(fileName, buffer, contentType = 'video/webm') {
  // Upload directly and exclusively to Supabase Storage ('booth' bucket -> 'sidance/' folder)
  // No local disk files saved to prevent filling up storage
  if (!supabase) {
    console.warn('Supabase client not initialized');
    return { success: false, error: 'Supabase client not initialized' };
  }

  try {
    const storagePath = `sidance/${fileName}`;
    const { data, error } = await supabase.storage
      .from('booth')
      .upload(storagePath, buffer, {
        contentType: contentType,
        upsert: true
      });

    if (error) {
      console.warn('Supabase video upload error:', error);
      return { success: false, error: error.message };
    }

    const { data: urlData } = supabase.storage.from('booth').getPublicUrl(storagePath);
    const publicUrl = (urlData && urlData.publicUrl) ? urlData.publicUrl : '';

    return {
      success: true,
      fileName,
      publicUrl
    };
  } catch (supaErr) {
    console.error('Supabase video upload exception:', supaErr);
    return { success: false, error: supaErr.message };
  }
}

export async function getSidanceVideos(limit = 100) {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase.storage
      .from('booth')
      .list('sidance', { limit: 1000, sortBy: { column: 'name', order: 'desc' } });

    if (error || !data) return [];

    return data
      .filter(f => f.name && (f.name.endsWith('.webm') || f.name.endsWith('.mp4')) && (f.metadata?.size || 0) > 1000)
      .slice(0, limit)
      .map(f => {
        const { data: urlData } = supabase.storage.from('booth').getPublicUrl(`sidance/${f.name}`);
        return {
          name: f.name,
          size: f.metadata?.size || 0,
          createdAt: f.created_at || f.updated_at || '',
          url: urlData?.publicUrl || ''
        };
      });
  } catch (err) {
    console.error('getSidanceVideos error:', err);
    return [];
  }
}

export async function deleteSidanceVideo(fileName) {
  if (!supabase) return { success: false, error: 'Supabase not initialized' };
  // Safety: only allow sidance_*.webm filenames
  if (!fileName || !fileName.startsWith('sidance_') || !fileName.endsWith('.webm')) {
    return { success: false, error: 'Invalid filename' };
  }
  try {
    const { error } = await supabase.storage
      .from('booth')
      .remove([`sidance/${fileName}`]);
    if (error) {
      console.warn('Supabase delete error:', error);
      return { success: false, error: error.message };
    }
    return { success: true, fileName };
  } catch (err) {
    console.error('deleteSidanceVideo exception:', err);
    return { success: false, error: err.message };
  }
}

// Heterotopia guestbook storage helpers
const HETEROTOPIA_FILE = path.resolve(__dirname, 'heterotopia_cards.json');

export async function getHeterotopiaCards() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('heterotopia_cards')
        .select('*')
        .order('created_at', { ascending: true });

      if (!error && Array.isArray(data)) {
        return data.filter(c => c.id !== 'live_stream_frame').map(c => {
          let posX = c.x;
          let posY = c.y;
          if (globalPositionCache[c.id] && (Date.now() - globalPositionCache[c.id].time < 60000)) {
            posX = globalPositionCache[c.id].x;
            posY = globalPositionCache[c.id].y;
          }
          return {
            id: c.id,
            author: c.author,
            text: c.text,
            photo: c.photo,
            photoTakenAt: c.photo_taken_at || c.photoTakenAt,
            x: posX,
            y: posY,
            rotation: c.rotation,
            createdAt: c.created_at || c.createdAt
          };
        });
      }
    } catch (e) {
      console.warn('Supabase getHeterotopiaCards fallback to local file:', e.message);
    }
  }

  if (!fs.existsSync(HETEROTOPIA_FILE)) {
    // Initial default demo cards so space isn't empty
    const initialCards = [
      {
        id: 'card_init_1',
        author: 'HETEROTOPIA',
        text: 'HETEROTOPIA에 오신 것을 환영합니다. 공간 곳곳에 당신의 시선과 자유로운 메시지를 남겨보세요.',
        photo: '',
        x: 0,
        y: 0,
        rotation: -2,
        createdAt: new Date().toISOString()
      },
      {
        id: 'card_init_2',
        author: 'ANON',
        text: '여기 너무 힙하다... 웹캠으로 바로 사진 찍어서 포스트잇 붙이기 📸',
        photo: '',
        x: 320,
        y: -150,
        rotation: 3,
        createdAt: new Date().toISOString()
      }
    ];
    try {
      fs.writeFileSync(HETEROTOPIA_FILE, JSON.stringify(initialCards, null, 2), 'utf8');
      return initialCards;
    } catch (e) {
      return initialCards;
    }
  }
  try {
    const data = fs.readFileSync(HETEROTOPIA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    console.error('Error reading heterotopia_cards.json:', e);
    return [];
  }
}

export async function saveHeterotopiaCard(cardInput) {
  let photoUrl = cardInput.photo || '';

  // 1. If Supabase is available and photo is base64, upload photo to Supabase storage
  if (supabase && photoUrl.startsWith('data:image/')) {
    try {
      const base64Data = photoUrl.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');
      const fileName = `heterotopia_${Date.now()}_${Math.floor(Math.random() * 1000)}.jpg`;
      const uploadRes = await uploadBoothPhoto(fileName, buffer);
      if (uploadRes.success && uploadRes.path) {
        photoUrl = `${supabaseUrl}/storage/v1/object/public/booth/${uploadRes.path}`;
      }
    } catch (err) {
      console.warn('Failed uploading heterotopia photo to Supabase Storage:', err);
    }
  }

  const newCard = {
    id: `card_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    author: cardInput.author || '익명',
    text: cardInput.text || '',
    photo: photoUrl,
    photoTakenAt: cardInput.photoTakenAt || new Date().toISOString(),
    x: typeof cardInput.x === 'number' ? cardInput.x : (Math.random() * 400 - 200),
    y: typeof cardInput.y === 'number' ? cardInput.y : (Math.random() * 400 - 200),
    rotation: typeof cardInput.rotation === 'number' ? cardInput.rotation : (Math.floor(Math.random() * 12) - 6),
    createdAt: new Date().toISOString()
  };

  // 2. Save to Supabase DB table if available
  if (supabase) {
    try {
      await supabase.from('heterotopia_cards').insert([{
        id: newCard.id,
        author: newCard.author,
        text: newCard.text,
        photo: newCard.photo,
        x: newCard.x,
        y: newCard.y,
        rotation: newCard.rotation,
        created_at: newCard.createdAt
      }]);
    } catch (e) {
      console.warn('Supabase saveHeterotopiaCard DB insert fallback to local file:', e.message);
    }
  }

  // 3. Local JSON fallback sync
  const cards = await getHeterotopiaCards();
  cards.push(newCard);
  try {
    fs.writeFileSync(HETEROTOPIA_FILE, JSON.stringify(cards, null, 2), 'utf8');
  } catch (e) {
    console.warn('Failed to write heterotopia_cards.json local file:', e);
  }
  return newCard;
}

const globalPositionCache = {};

export async function updateHeterotopiaCardPosition(id, x, y) {
  const roundedX = Math.round(Number(x) || 0);
  const roundedY = Math.round(Number(y) || 0);
  globalPositionCache[id] = { x: roundedX, y: roundedY, time: Date.now() };

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('heterotopia_cards')
        .update({ x: roundedX, y: roundedY })
        .eq('id', id)
        .select();

      if (error) {
        console.warn('Supabase update position error:', error.message);
      }
    } catch (e) {
      console.warn('Supabase updateHeterotopiaCardPosition error:', e.message);
    }
  }

  try {
    const cards = await getHeterotopiaCards();
    const card = cards.find(c => c.id === id);
    if (card) {
      card.x = roundedX;
      card.y = roundedY;
      fs.writeFileSync(HETEROTOPIA_FILE, JSON.stringify(cards, null, 2), 'utf8');
    }
  } catch (e) {
    console.warn('Failed to update heterotopia_cards.json position:', e);
  }
}

let memoryLiveFrame = null;
let memoryLiveTime = 0;
let lastSupabaseSyncTime = 0;
let isSyncingToSupabase = false;

export async function saveLiveStreamFrame(image) {
  memoryLiveFrame = image;
  memoryLiveTime = Date.now();

  const now = Date.now();
  if (supabase && image && image.startsWith('data:image/') && !isSyncingToSupabase && (now - lastSupabaseSyncTime >= 2000)) {
    isSyncingToSupabase = true;
    lastSupabaseSyncTime = now;

    (async () => {
      try {
        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
        const buffer = Buffer.from(base64Data, 'base64');

        await supabase.storage
          .from('booth')
          .upload('live_stream.jpg', buffer, {
            contentType: 'image/jpeg',
            upsert: true
          });

        const publicUrl = `${supabaseUrl}/storage/v1/object/public/booth/live_stream.jpg`;

        await supabase.from('heterotopia_cards').upsert([{
          id: 'live_stream_frame',
          author: 'STREAM',
          text: 'LIVE_STREAM',
          photo: publicUrl,
          x: 0,
          y: 0,
          created_at: new Date().toISOString()
        }]);
      } catch (err) {
        console.warn('Live stream Supabase sync error:', err.message);
      } finally {
        isSyncingToSupabase = false;
      }
    })();
  }
}

export async function getLiveStreamFrame() {
  const now = Date.now();

  if (memoryLiveTime > 0 && (now - memoryLiveTime < 20000)) {
    return {
      active: true,
      frame: memoryLiveFrame,
      updatedAt: memoryLiveTime
    };
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('heterotopia_cards')
        .select('*')
        .eq('id', 'live_stream_frame')
        .single();

      if (!error && data && data.created_at) {
        const updatedAt = new Date(data.created_at).getTime();
        if (now - updatedAt < 20000) {
          const frameSrc = data.photo.startsWith('http') 
            ? `${data.photo}?t=${updatedAt}` 
            : data.photo;

          return {
            active: true,
            frame: frameSrc,
            updatedAt
          };
        }
      }
    } catch (e) {
      console.warn('Supabase getLiveStreamFrame error:', e.message);
    }
  }

  return {
    active: false,
    frame: null,
    updatedAt: memoryLiveTime
  };
}



// ===================== Call Booth (phone / control / speaker) =====================
const CALL_DIR = 'calls';
const CALL_LOCAL_DIR = path.resolve(__dirname, 'public', 'recordings', CALL_DIR);
const RING_TIMEOUT_MS = 60 * 1000;

const callDefault = () => ({
  status: 'idle', // idle | ringing | active | ended
  callId: '',
  name: '',
  duration: 180, // seconds
  dialedAt: 0,
  answeredAt: 0,
  endedAt: 0,
  endReason: '' // hangup | declined | missed | timeout | admin
});
let memCall = callDefault();

async function readRawCallState() {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('booth_call').select('state').eq('id', 1).maybeSingle();
      if (!error && data && data.state) return { ...callDefault(), ...data.state };
    } catch (e) { /* fall through to memory */ }
  }
  return { ...memCall };
}

async function writeCallState(state) {
  memCall = { ...state };
  if (supabase) {
    try {
      await supabase.from('booth_call').upsert({ id: 1, state, updated_at: new Date().toISOString() });
    } catch (e) { console.warn('booth_call write failed, using memory only:', e.message); }
  }
  return state;
}

export async function getCallState() {
  const s = await readRawCallState();
  const now = Date.now();
  if (s.status === 'ringing' && now - s.dialedAt > RING_TIMEOUT_MS) {
    return writeCallState({ ...s, status: 'ended', endedAt: now, endReason: 'missed' });
  }
  if (s.status === 'active' && now - s.answeredAt > s.duration * 1000 + 3000) {
    return writeCallState({ ...s, status: 'ended', endedAt: now, endReason: 'timeout' });
  }
  return s;
}

export async function dialCall(name, duration) {
  const s = {
    ...callDefault(),
    status: 'ringing',
    callId: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name,
    duration,
    dialedAt: Date.now()
  };
  return writeCallState(s);
}

export async function answerCall(callId) {
  const s = await getCallState();
  if (s.status !== 'ringing' || s.callId !== callId) return null;
  return writeCallState({ ...s, status: 'active', answeredAt: Date.now() });
}

export async function endCall(callId, reason) {
  const s = await getCallState();
  if (s.callId !== callId || (s.status !== 'ringing' && s.status !== 'active')) return s;
  return writeCallState({ ...s, status: 'ended', endedAt: Date.now(), endReason: reason });
}

export async function reportUpload(callId, info) {
  const s = await readRawCallState();
  if (s.callId !== callId) return s;
  return writeCallState({ ...s, lastUpload: { ...info, at: Date.now() } });
}

export async function resetCall() {
  return writeCallState(callDefault());
}

const b64u = (str) => Buffer.from(str, 'utf8').toString('base64url');
const unb64u = (str) => { try { return Buffer.from(str, 'base64url').toString('utf8'); } catch { return ''; } };

export async function saveCallRecording(name, buffer, ext, contentType) {
  const stamp = new Date(Date.now() + 9 * 3600000).toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const fileName = `${stamp}_${b64u(name || 'unknown')}.${ext}`;
  if (supabase) {
    const { error } = await supabase.storage.from('booth')
      .upload(`${CALL_DIR}/${fileName}`, buffer, { contentType, upsert: true });
    if (error) return { success: false, error: error.message };
    return { success: true, fileName };
  }
  try {
    fs.mkdirSync(CALL_LOCAL_DIR, { recursive: true });
    fs.writeFileSync(path.join(CALL_LOCAL_DIR, fileName), buffer);
    return { success: true, fileName };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

export async function listCallRecordings() {
  const toItem = (fname, size, createdAt, url) => {
    const m = fname.match(/^(\d{14})_([A-Za-z0-9_-]+)\.(mp4|webm|m4a|ogg)$/);
    if (!m) return null;
    return { fileName: fname, name: unb64u(m[2]), stamp: m[1], size, createdAt, url };
  };
  let items = [];
  if (supabase) {
    const { data, error } = await supabase.storage.from('booth')
      .list(CALL_DIR, { limit: 1000, sortBy: { column: 'name', order: 'desc' } });
    if (!error && data) {
      items = data.map(f => toItem(f.name, f.metadata?.size || 0, f.created_at || '',
        supabase.storage.from('booth').getPublicUrl(`${CALL_DIR}/${f.name}`).data?.publicUrl || '')).filter(Boolean);
    }
  } else if (fs.existsSync(CALL_LOCAL_DIR)) {
    items = fs.readdirSync(CALL_LOCAL_DIR).map(f => {
      const st = fs.statSync(path.join(CALL_LOCAL_DIR, f));
      return toItem(f, st.size, st.mtime.toISOString(), `/recordings/${CALL_DIR}/${f}`);
    }).filter(Boolean);
  }
  return items.filter(i => i.size > 500).sort((a, b) => b.stamp.localeCompare(a.stamp));
}

export async function deleteCallRecording(fileName) {
  if (!/^\d{14}_[A-Za-z0-9_-]+\.(mp4|webm|m4a|ogg)$/.test(fileName || '')) return { success: false, error: 'Invalid filename' };
  if (supabase) {
    const { error } = await supabase.storage.from('booth').remove([`${CALL_DIR}/${fileName}`]);
    return error ? { success: false, error: error.message } : { success: true };
  }
  try { fs.unlinkSync(path.join(CALL_LOCAL_DIR, fileName)); return { success: true }; }
  catch (e) { return { success: false, error: e.message }; }
}

// ----- Speaker (ambient playback) state: stored in booth_call row id=2 -----
let memSpeaker = { playing: false, lastSeen: 0 };
export async function getSpeakerState() {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('booth_call').select('state').eq('id', 2).maybeSingle();
      if (!error && data && data.state) return { playing: false, lastSeen: 0, ...data.state };
    } catch (e) { /* memory fallback */ }
  }
  return { ...memSpeaker };
}
export async function patchSpeakerState(patch) {
  const next = { ...(await getSpeakerState()), ...patch };
  memSpeaker = next;
  if (supabase) {
    try { await supabase.from('booth_call').upsert({ id: 2, state: next, updated_at: new Date().toISOString() }); }
    catch (e) { console.warn('speaker state write failed:', e.message); }
  }
  return next;
}
