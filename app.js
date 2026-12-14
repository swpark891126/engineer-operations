
"use strict";
const storageKey = "engineer-desk-v1";
const languageKey = "engineer-desk-language";
let language = "ko";
try { language=localStorage.getItem(languageKey)||"ko"; } catch(error) { console.warn("Language preference unavailable",error.message); }
const enText = new Map(Object.entries({
  "업무 화면":"Workspace", "일정 · 부하율":"Schedule · Utilization", "근태":"Attendance", "고객 연락처":"Customer Contacts", "변화관리":"Change Management", "권한 관리":"Access Control", "로그인 계정 (미리보기)":"Signed-in account (preview)", "화면 보기 역할":"Preview role", "관리자":"Admin", "사무직":"Office", "엔지니어":"Engineer", "접근 해제":"Access disabled", "업무 공간":"Workspace", "샘플 데이터":"Sample data", "일정 빠른 추가":"Quick add schedule", "+ 일정 추가":"+ Add schedule", "일정 추가":"Add schedule", "취소":"Cancel", "저장":"Save", "닫기":"Close", "수정":"Edit", "삭제":"Delete", "추가":"Add", "검색":"Search", "이름":"Name", "고객":"Customer", "회사":"Company", "부서":"Department", "직책":"Title", "직함":"Job title", "이메일":"Email", "전화번호":"Phone", "회사 전화":"Office phone", "휴대전화":"Mobile", "팩스":"Fax", "웹사이트":"Website", "주소":"Address", "메모":"Notes", "방문 유형":"Visit type", "방문·업무 유형":"Visit / work type", "계약":"Contract", "영업 담당자":"Sales representative", "계약 코드":"Contract code", "출장":"Business trip", "교육":"Training", "내부 업무":"Internal work", "고객 방문":"Customer visit", "Before Service":"Before Service", "휴가":"Vacation", "반차":"Half-day leave", "병가":"Sick leave", "기타":"Other", "시작일":"Start date", "종료일":"End date", "기간":"Period", "주간":"Week", "월간":"Month", "이전 주":"Previous week", "다음 주":"Next week", "저번달":"Previous month", "다음달":"Next month", "내 일정":"My schedule", "전체 일정":"Team schedule", "가용 시간":"Available time", "부하율":"Utilization", "근무 시간":"Work hours", "주간 리포트":"Weekly report", "관리자 이메일":"Admin email", "메일":"Email", "변경":"Change", "상태":"Status", "담당자":"Assignee", "읽기":"Read", "쓰기":"Write", "화면 권한":"Screen access", "일정 관리":"Schedule management", "근태 관리":"Attendance management", "연락처 관리":"Contact management", "사용 가능한 화면 없음":"No screens available", "언어 선택":"Select language",
  "엔지니어 일정":"Engineer schedule", "팀의 방문 일정과 부하율을 확인합니다.":"Review team visits and utilization.", "배정 일정과 부하율을 확인합니다.":"'s assigned schedule and utilization.", "일정 조회 대상":"Schedule scope", "일정 조회 단위":"Calendar view", "비활성 엔지니어 포함":"Include inactive engineers", "계약 방문":"Contract visits", "계약 방문의 영업 담당자를 입력하세요.":"Enter a sales representative for contract visits.", "활성 엔지니어":"Active engineers", "주간 가용 시간":"Weekly available time", "주간 배정 시간":"Weekly assigned hours", "가용 시간 초과":"Over available capacity", "표시할 엔지니어가 없습니다.":"No engineers to display.", "주간 가용 시간 = 기준 주간 시간 − 근태 차감 시간 + 관리자 날짜별 조정. 부하율 = 배정 시간 ÷ 근태 반영 가용 시간.":"Weekly available hours = base weekly hours − attendance deductions. Utilization = assigned hours ÷ adjusted available hours.", "근태 관리":"Attendance management", "휴가나 반차의 시작일과 종료일을 입력하면 각 주의 가용 시간에 반영됩니다.":"Enter leave dates to adjust weekly availability.", "근태 반영 주간 가용 시간":"Weekly availability after attendance", "기준 시간":"Base capacity", "근태 차감":"Attendance deduction", "가용 시간/일":"Available time / day", "근태 기간":"Attendance period", "근태 유형":"Attendance type", "하루 차감":"Daily deduction", "이번 주 차감":"Deducted this week", "검토 항목":"Review items", "매주 월요일 09:00 한국 시간":"Every Monday at 09:00 KST", "진행 중":"In progress", "완료":"Complete", "사용자":"Users", "일정에 표시할 인원":"Staff shown on schedule", "역할 변경 이력":"Role change history", "일정용 인원 상태":"Schedule status", "엔지니어 선택":"Select engineer", "아니요":"No", "예":"Yes", "활성":"Active", "비활성":"Inactive", "월간 일정":"Monthly events", "월간 예약 시간":"Monthly booked hours", "일정":"Schedule", "유형":"Type", "시작":"Start", "상세":"Details", "편집":"Edit", "제목":"Title", "일정 제목":"Schedule title", "시작 시각":"Start time", "하루 예약 시간":"Hours per day", "고객사 또는 장소":"Customer / location", "계정 역할":"Account role", "로그인 ID (UPN)":"Sign-in ID (UPN)", "샘플 명함의 인식 결과입니다. 각 필드를 편집할 수 있습니다.":"Sample business card scan. Review and edit each field.", "인식한 연락처입니다. 이름과 번호 등 각 필드를 확인한 뒤 저장하세요.":"Scanned contact. Review the name, phone numbers, and other fields before saving.", "하루 예약 시간은 시작일부터 종료일까지 모든 날짜에 적용됩니다.":"Daily hours apply to every date from start through end.", "기간에 주말 포함":"Include weekends in period", "명함 인식 원문 / 메모":"Scanned card text / notes", "연결 없음":"Not linked", "열기":"Open", "변경 이력이 없습니다.":"No change history.", "연결할 로그인 계정":"Linked sign-in account", "일정용 인원":"Scheduled staff", "일정 조회 권한":"Schedule access", "읽기 권한":"Read access", "쓰기 권한":"Write access", "운영 관리자":"Operations Admin",
  "김도윤":"Doyoon Kim", "박서연":"Seoyeon Park", "이준호":"Junho Lee", "최민지":"Minji Choi", "정현우":"Hyunwoo Jung", "윤지민":"Jimin Yoon", "박지원":"Jiwon Park", "임소라":"Sora Lim", "조하늘":"Haneul Jo", "한유진":"Yujin Han", "오수현":"Suhyun Oh", "문재희":"Jaehee Moon", "백유진":"Yujin Baek", "한지수":"Jisu Han", "다온정밀":"Daon Precision", "세원플랜트":"Sewon Plant", "온빛테크":"Onbit Tech", "가온산업":"Gaon Industries", "정기 설비 점검":"Routine equipment inspection", "현장 시운전":"On-site commissioning", "정비 지원":"Maintenance support", "제어반 테스트":"Control panel testing", "결과 보고":"Results report", "안전 교육":"Safety training", "고객 설비 개선":"Customer equipment improvement", "정비 계획 검토":"Maintenance plan review", "현장 인수인계":"On-site handover", "장비 교정":"Equipment calibration", "기술 교육":"Technical training", "원격 장애 대응":"Remote issue response", "설치 지원":"Installation support", "문서 검토":"Document review", "시운전 점검":"Commissioning inspection", "운전원 교육":"Operator training", "후속 점검":"Follow-up inspection", "절차서 검토":"Procedure review", "예방 정비":"Preventive maintenance", "현장 점검표 개정":"Revise field inspection checklist", "주간 배정 회의 일정 조정":"Adjust weekly assignment meeting", "고객 연락처 필드 정리":"Organize customer contact fields", "설비팀장":"Facilities Team Lead", "기술 매니저":"Technical Manager", "구매 담당":"Purchasing Contact", "설비기술팀":"Facilities Engineering", "책임":"Lead Engineer", "서울시 중구":"Jung-gu, Seoul", "회사 전화":"Office phone", "전화":"Phone", "운영 관리자":"Operations Admin", "엔지니어 운영":"Engineer Operations", "선택 날짜":"Selected date", "주간 리포트":"Weekly report", "주간 일정":"Weekly schedule", "주간 방문":"Weekly visits", "PNG 이미지":"PNG image", "전체":"All", "기간:":"Period: ", "총":"Total ", "건":"items", "시간":"hours", "이름 (한국어)":"Name (Korean)", "고객 연락처":"Customer contacts", "접근 권한":"Access permissions", "변경 항목":"Change item", "카메라를 열 수 없습니다.":"Could not start the camera.", "이 브라우저에서는 카메라를 열 수 없습니다. 명함 사진을 선택해 주세요.":"This browser cannot access the camera. Choose a business card photo instead.", "카메라 사용 권한을 확인하고 있습니다.":"Checking camera permission…", "명함의 네 모서리가 화면 안에 있을 때 촬영하세요.":"Keep all four corners of the card in frame before capturing.", "카메라 권한이나 연결을 확인하거나 명함 사진을 선택해 주세요.":"Check camera permission and connection, or choose a business card photo.", "한글·영문 인식 모델을 불러오고 있습니다.":"Loading Korean and English text recognition…", "명함 인식 중 ":"Scanning business card ", "읽을 수 있는 글자가 없습니다. 밝은 곳에서 다시 촬영해 주세요.":"No text detected. Try again in a well-lit area.", "명함을 읽지 못했습니다. 인터넷 연결과 이미지 형식을 확인한 뒤 다시 시도해 주세요.":"Could not read the card. Check your internet connection and image format, then try again.", "인식할 수 있는 글자가 없습니다.":"No readable text found.", "명함을 읽지 못했습니다.":"Could not read the business card.", "업무 공간 / ":"Workspace / ", "선택 일정":"Selected schedule", "부하율 · 가용 시간/일":"Utilization · available hours/days", "영업 담당자":"Sales representative", "가용 시간 초과":"Over available capacity", "사용 가능한 화면 없음":"No screens available", "일정 정보":"Schedule details", "관리자용 주간 방문 리포트":"Admin weekly visit report", "대시보드 PNG":"Dashboard PNG", "이미지 포함 메일 초안":"Email draft with image", "메일 초안에 표와 PNG 이미지를 넣습니다. 메일 앱에서 초안을 열어 전송하세요. 편집이 되지 않으면 PNG를 내려받아 새 메일에 첨부할 수 있습니다.":"The email draft includes a table and PNG. Open it in your mail app to send. If the draft cannot be edited, download the PNG and attach it to a new email.", "주간 알림 메일 미리보기":"Weekly reminder email preview", "근태를 등록할 활성 엔지니어가 없습니다.":"No active engineers are available for attendance entry.", "일정을 배정할 활성 엔지니어가 없습니다.":"No active engineers are available for scheduling.", "이름 또는 제목을 입력하세요.":"Enter a name or title.", "가용 시간 초과":"Over capacity", "근태 반영 기준":"Attendance-adjusted", "직원":"Staff", "개인 일정":"Personal schedule", "시작일·종료일":"start and end dates", "가용 엔지니어":"Available engineers", "엔지니어 부하율":"Engineer utilization", "사무직 부하율":"Office utilization", "가용 / 전체":"Available / total", "근태 반영 기준":"Attendance-adjusted"
}));
for(const [ko,en] of Object.entries({
  "엔지니어 운영":"Engineer Operations", "샘플 명함":"Sample card", "카메라로 명함 읽기":"Scan business card", "고객 검색":"Search contacts", "이름 · 회사 · 이메일 검색":"Search name, company, or email", "연락처 추가":"Add contact", "카메라 화면":"Camera preview", "명함을 프레임 안에 수평으로 놓고 촬영하세요.":"Align the business card horizontally in the frame, then capture.", "카메라 켜기":"Start camera", "촬영 및 인식":"Capture and scan", "카메라가 연결되지 않으면 명함 사진을 선택하세요":"If no camera is available, choose a business card photo", "업무 데이터를 조회·입력·수정할 수 있습니다.":"can view, create, and edit work data.", "관리자는 삭제할 수 있습니다.":"Admins can delete records. ", "화면별 권한":"Screen permissions", "일정 입력·수정은 일반 사용자 본인 일정에 적용됩니다.":"Non-admin schedule edits apply to the user's own schedule.", "읽기":"Read", "쓰기":"Write", "조회":"Read", "조회 · 입력/수정 · 삭제":"Read · Create/Edit · Delete", "입력·수정":"Create/Edit", "입력 수정":"Create/Edit", "허용":"Allowed", "제한":"Restricted", "권한 관리":"Access control", "접근 권한 관리":"Access control", "사용자의 역할과 화면별 접근을 관리합니다.":"Manage user roles and access by screen.", "계정 역할 추가":"Add account", "사무직과 엔지니어는 업무 데이터를 조회·입력·수정할 수 있습니다.":"Office staff and engineers can view, create, and edit work data.", "미리보기 적용":"Applied in preview", "일정에 표시할 인원":"Staff on schedule", "주간 변화관리":"Weekly change management", "변경 사항과 조치 결과를 기록하고 검토 기한을 확인합니다.":"Record changes, actions, and review deadlines.", "알림 메일 미리보기":"Preview reminder email", "항목 추가":"Add item", "검토 기한":"Review deadline", "항목":"Item", "담당자 이메일":"Owner email", "변경 제목":"Change title", "변경 내용과 조치 결과":"Change details and actions", "검토 기한이 지났거나 이번 주에 도래하는 미완료 항목은":"Open items overdue or due this week: ", "발송 일정":"Schedule", "받는 사람":"To", "제목":"Subject", "주간 변화관리":"Weekly change management", "미완료 항목을 검토해 주세요":"Please review open items", "미리보기에서는 실제 메일이 발송되지 않습니다.":"No email is sent from this preview.", "고객 연락처":"Customer contacts", "고객 연락처를 등록하고 검색합니다.":"Register and search customer contacts.", "샘플 명함의 인식 결과입니다. 각 필드를 편집할 수 있습니다.":"Sample business card scan. Review and edit each field.", "회사 전화":"Office phone", "직함":"Job title", "일정 없음":"No scheduled work", "표시할 항목이 없습니다.":"No records to display.", "선택 일정 추가":"Add selected dates", "선택일 일정 추가":"Add schedule for selected day", "저번 달":"Previous month", "다음 달":"Next month", "오늘":"Today", "이전":"Previous", "다음":"Next", "엔지니어별 가용 시간과 부하율":"Availability and utilization by staff", "일정 상세":"Schedule details", "일정 기간":"Schedule period", "현장":"Site", "하루 시간":"Hours per day", "이번 주 배정":"Assigned this week", "영업 담당":"Sales representative", "일정 없음":"No scheduled items", "표시할 엔지니어가 없습니다.":"No staff to display.", "근태를 반영한 가용 시간":"Attendance-adjusted availability", "하루 차감 시간":"Hours deducted per day", "주간 예약 시간":"Weekly booked hours", "예시 항목을 삭제할까요?":"Delete this sample record?", "사용 가능한 화면이 지정되어 있지 않습니다.":"No screens are enabled for this role.", "현재 역할에 열 수 있는 화면이 지정되어 있지 않습니다.":"No screens are enabled for the current role.", "전체 직원 일정":"Team schedule", "일정 빠른 추가":"Quick add schedule", "영업":"Sales", "가용 시간 조정":"Availability adjustment", "달력":"Calendar", "주간 리포트":"Weekly report", "주간 방문 리포트":"Weekly visit report", "일정·부하율":"Schedule · Utilization", "매주 월요일 오전 9시 (한국 시간)":"Every Monday at 9:00 AM KST", "사무직 업무 담당자":"Office operations owner", "주간 방문 리포트":"Weekly visit report", "표와 PNG 이미지를 넣습니다.":"Includes a table and PNG image.", "메일 초안":"Email draft", "미리보기 저장소를 열 수 없습니다.":"Could not open preview storage.", "이 브라우저에서 변경을 저장할 수 없습니다.":"Could not save changes in this browser.",
  "공지사항":"Notices", "공지 작성":"Create notice", "공지사항 목록":"Notice directory", "직원에게 공유할 공지사항을 등록하고 게시 기간과 대상을 관리합니다.":"Create staff announcements and manage their audience and posting dates.", "게시 대상":"Audience", "게시 시작일":"Start date", "게시 종료일":"End date", "게시 상태":"Publication status", "공지 제목":"Notice title", "공지 내용":"Notice details", "중요 공지로 표시":"Pin this notice", "게시":"Published", "임시저장":"Draft", "전체":"All staff", "대상: ":"Audience: ", "게시 기간: ":"Posting period: ", "종료일 없음":"No end date", "작성자: ":"Author: ", "표시할 공지사항이 없습니다.":"No notices to display.", "게시 종료일은 시작일 이후여야 합니다.":"The end date must be on or after the start date.", "12월 정기 점검 일정 안내":"December routine inspection schedule", "12월 정기 점검 일정을 확인하고 담당 엔지니어는 방문 전 고객과 시간을 조율해 주세요.":"Please review the December inspection schedule. Assigned engineers should confirm visit times with customers in advance.", "주간 고객 방문 보고서":"Weekly customer visit report", "출장 일정 및 비용 검토":"Review trip schedule and expenses", "서비스 계약 자료 정리":"Organize service contract records", "주간 가용 시간":"Weekly available time", "기준 주간 시간":"Base weekly capacity", "근태 차감 시간":"Attendance deduction", "근태 반영 가용 시간":"Attendance-adjusted capacity", "직원별 가용 시간과 부하율":"Staff capacity and utilization", "고객 연락처 필드 정리":"Organize customer contact fields", "현장 점검 항목과 사진 첨부 기준 검토":"Review field inspection items and photo attachment standards", "사무직과 엔지니어의 주간 일정 확정 시간 조정":"Adjust the weekly schedule confirmation time for office staff and engineers", "회사 전화, 휴대전화, 팩스 필드 분리":"Separate office phone, mobile, and fax fields"
})) enText.set(ko,en);
Object.entries({"공지사항":"Notices","공지 작성":"Create notice","공지사항 목록":"Notice directory","직원에게 공유할 공지사항을 등록하고 게시 기간과 대상을 관리합니다.":"Create staff announcements and manage audiences and posting dates.","게시 대상":"Audience","게시 시작일":"Start date","게시 종료일":"End date","게시 상태":"Publication status","공지 제목":"Notice title","공지 내용":"Notice details","중요 공지로 표시":"Pin this notice","게시":"Published","임시저장":"Draft","전체":"All staff","대상: ":"Audience: ","게시 기간: ":"Posting period: ","종료일 없음":"No end date","작성자: ":"Author: ","표시할 공지사항이 없습니다.":"No notices to display.","게시 종료일은 시작일 이후여야 합니다.":"The end date must be on or after the start date.","12월 정기 점검 일정 안내":"December routine inspection schedule","12월 정기 점검 일정을 확인하고 담당 엔지니어는 방문 전 고객과 시간을 조율해 주세요.":"Review the December inspection schedule. Assigned engineers should confirm visit times with customers in advance.","주간 고객 방문 보고서":"Weekly customer visit report","출장 일정 및 비용 검토":"Review trip schedule and expenses","서비스 계약 자료 정리":"Organize service contract records","기준 주간 시간":"Base weekly capacity","근태 차감 시간":"Attendance deduction","근태 반영 가용 시간":"Attendance-adjusted capacity","직원별 가용 시간과 부하율":"Staff capacity and utilization","현장 점검 항목과 사진 첨부 기준 검토":"Review field inspection items and photo attachment standards","사무직과 엔지니어의 주간 일정 확정 시간 조정":"Adjust the weekly schedule confirmation time for office staff and engineers","회사 전화, 휴대전화, 팩스 필드 분리":"Separate office phone, mobile, and fax fields","엔지니어 주간 대시보드":"Weekly staff dashboard","활성 직원":"Active staff","배정 ":"Booked ","기준 ":"Base ","근태 차감 ":"Attendance deduction ","중요":"Pinned","일정 없음":"No schedule","이름 (한국어)":"Name (Korean)","부하율 · 가용 시간/일":"Utilization · available hours/day","직원":"Staff","게시 기간":"Posting period","작성자":"Author","게시":"Published","임시 저장":"Draft","12월 정기 점검":"December routine inspection"}).forEach(([ko,en])=>enText.set(ko,en));
function applyLanguage() {
  document.documentElement.lang=language;
  document.title=(language==="en"?enText.get(titles[page])||titles[page]:titles[page])+" | Power Desk";
  const brand=document.querySelector(".brand strong");if(brand)brand.textContent="Power Desk";
  const nav=document.querySelector(".nav");if(nav)nav.setAttribute("aria-label",language==="en"?"Workspace":"업무 화면");
  const picker=document.querySelector("#language-select"); if(picker) picker.value=language;
  document.querySelectorAll("[data-page]").forEach(tab=>{const label=titles[tab.dataset.page]; const labelNode=tab.querySelector("span"); if(label&&labelNode) labelNode.textContent=language==="en"?enText.get(label)||label:label;});
  const tag=document.querySelector("[data-i18n=sample]"); if(tag) tag.textContent=language==="en"?"Sample data":"샘플 데이터";
  const breadcrumb=document.querySelector("#breadcrumb"); if(breadcrumb) breadcrumb.textContent=language==="en"?(enText.get(titles[page])||titles[page]||"No screens available"):(titles[page]||"사용 가능한 화면 없음");
  translateAppShell();
  const screen=document.querySelector("#screen"),editor=document.querySelector("#editor"),menu=document.querySelector("#calendar-menu");
  if(language==="en") [screen,editor,menu].forEach(root=>{if(!root)return;const translations=[...enText].sort((a,b)=>b[0].length-a[0].length);const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){let value=node.nodeValue;for(const [ko,en] of translations)value=value.split(ko).join(en);node.nodeValue=value;}root.querySelectorAll("input,textarea,[aria-label],[title]").forEach(el=>{if(el.placeholder)for(const [ko,en]of translations)el.placeholder=el.placeholder.split(ko).join(en);for(const attribute of ["aria-label","title"])if(el.hasAttribute(attribute))for(const [ko,en]of translations)el.setAttribute(attribute,el.getAttribute(attribute).split(ko).join(en));});});
  else {const quick=document.querySelector("#calendar-menu button");if(quick)quick.textContent="+ 일정 추가";const menu=document.querySelector("#calendar-menu");if(menu)menu.setAttribute("aria-label","일정 빠른 추가");}
}
const liveTranslation=new MutationObserver(records=>{
  if(language!=="en") return;
  const translations=[...enText].sort((a,b)=>b[0].length-a[0].length);
  const translateNode=node=>{if(node.nodeType===Node.TEXT_NODE){let value=node.nodeValue;for(const [ko,en] of translations)value=value.split(ko).join(en);if(value!==node.nodeValue)node.nodeValue=value;}else if(node.nodeType===Node.ELEMENT_NODE)node.childNodes.forEach(translateNode);};
  records.forEach(record=>{if(record.type==="characterData")translateNode(record.target);else record.addedNodes.forEach(translateNode);});
});
liveTranslation.observe(document.body,{subtree:true,childList:true,characterData:true});
enText.set("엔지니어 현장 지도","Engineer Site Map");
enText.set("프로젝트 이름","Project name");
enText.set("프로젝트 코드","Project code");
enText.set("공장 이름","Factory name");
enText.set("장비 시리얼 번호","Equipment serial number");
enText.set("대상 압축기 대수","Compressor count");
enText.set("사용자 관리","User management");
const titles = {dashboard:"대시보드",schedule:"일정 · 부하율", notices:"공지사항", fieldMap:"엔지니어 현장 지도", contacts:"고객 연락처", attendance:"근태", changes:"변화관리", access:"사용자 관리"};
const roles = {admin:"관리자", office:"사무직", engineer:"엔지니어", viewer:"뷰어", none:"접근 해제"};
const managedPages=Object.keys(titles).filter(page=>page!=="access");
const screenRoles=["office","engineer","viewer"];
enText.set("뷰어","Viewer");enText.set("가용 시간 편집","Edit availability");enText.set("관리자 조정","Admin adjustment");
const visit = {"계약":{css:"contract",label:"계약"},"Before Service":{css:"before",label:"Before Service"},"AS":{css:"after",label:"AS"}};
const workTypes = [...Object.keys(visit),"고객 방문","출장","교육","내부 업무"];
const absenceTypes = {"휴가":8,"반차":4,"병가":8,"기타":8};
const workdayHours=8;
const seedPeople = [
  {id:"e1", name:"김도윤",nameKo:"김도윤",nameEn:"Doyoon Kim", capacity:40},{id:"e2", name:"박서연",nameKo:"박서연",nameEn:"Seoyeon Park", capacity:40},
  {id:"e3", name:"이준호",nameKo:"이준호",nameEn:"Junho Lee", capacity:36},{id:"e4", name:"최민지",nameKo:"최민지",nameEn:"Minji Choi", capacity:40},
  {id:"e5", name:"정현우",nameKo:"정현우",nameEn:"Hyunwoo Jung", capacity:32},{id:"e6", name:"윤지민",nameKo:"윤지민",nameEn:"Jimin Yoon", capacity:40}
];
const sampleWeek = "2026-12-07";
const slotSamples = [
  ["e1",0,"09:00",8,"정기 설비 점검","고객 방문"],["e1",1,"09:00",8,"현장 시운전","고객 방문"],["e1",2,"09:00",8,"현장 시운전","고객 방문"],["e1",3,"09:00",8,"정비 지원","고객 방문"],["e1",4,"09:00",8,"제어반 테스트","고객 방문"],["e1",4,"18:00",4,"결과 보고","내부 업무"],
  ["e2",0,"09:00",8,"안전 교육","교육"],["e2",1,"09:00",8,"고객 설비 개선","고객 방문"],["e2",3,"10:00",8,"정비 계획 검토","내부 업무"],["e2",4,"09:00",8,"현장 인수인계","고객 방문"],
  ["e3",0,"09:00",8,"장비 교정","고객 방문"],["e3",2,"09:00",8,"기술 교육","교육"],["e3",3,"09:00",6,"원격 장애 대응","내부 업무"],
  ["e4",1,"09:00",8,"설치 지원","고객 방문"],["e4",2,"09:00",8,"설치 지원","고객 방문"],["e4",4,"09:00",8,"문서 검토","내부 업무"],
  ["e5",0,"09:00",8,"시운전 점검","고객 방문"],["e5",1,"09:00",8,"시운전 점검","고객 방문"],["e5",2,"09:00",8,"운전원 교육","교육"],["e5",4,"09:00",8,"후속 점검","고객 방문"],
  ["e6",1,"10:00",6,"절차서 검토","내부 업무"],["e6",2,"09:00",8,"예방 정비","고객 방문"],["e6",3,"09:00",8,"예방 정비","고객 방문"]
];
const cardSample = {name:"한지수", company:"가온산업", department:"설비기술팀", job:"책임", email:"jisu.han@example.com", phone:"02-555-0120", mobile:"010-5550-0120", fax:"02-555-0121", website:"https://example.com", address:"서울시 중구", notes:"한지수 · 설비기술팀 책임\n가온산업 · jisu.han@example.com"};
let state = window.EngineerDeskData.normalize(load());
let page = window.PowerDeskCloud?.enabled&&titles[new URLSearchParams(location.search).get("page")]?new URLSearchParams(location.search).get("page"):"dashboard";
const cloudMode = window.PowerDeskCloud?.enabled===true;
const viewerMode = !cloudMode && new URLSearchParams(location.search).get("view")==="viewer";
let role = cloudMode?window.PowerDeskCloud.me.role:(viewerMode?"viewer":"admin");
let loginAccount = cloudMode?window.PowerDeskCloud.me.accountId:viewerMode?(state.accounts.find(a=>a.role==="viewer"&&a.accountEnabled!==false)?.id||""):"a0";
let week = weekStart(cloudMode?today():sampleWeek);
let viewMode = "week";
let scheduleScope = "team";
let selectedDate = cloudMode?today():"2026-12-10";
let contactTerm = "";
let changeFilter = "전체";
let showInactive = false;
let countryFilter = (()=>{try{return localStorage.getItem("power-desk-country-filter")||"all";}catch{return "all";}})();
let holidayYear = "";
let rangeSelection, calendarDrag, contextRange;
let cameraStream;
let cameraRequest = 0;
let ocrScript;
let toastTimer;
const screen = document.querySelector("#screen");
const editor = document.querySelector("#editor");
function addDays(date, days) {
  const time = new Date(date + "T00:00:00Z");
  time.setUTCDate(time.getUTCDate() + days);
  return time.toISOString().slice(0,10);
}
function today() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
}
function weekStart(date) {return addDays(date,-new Date(date+"T00:00:00Z").getUTCDay());}
function monthStart(date) {return date.slice(0,7)+"-01";}
function moveMonth(date, step) {
  const value = new Date(monthStart(date)+"T00:00:00Z");
  value.setUTCMonth(value.getUTCMonth()+step);
  return value.toISOString().slice(0,10);
}
function shortDay(date) {return Number(date.slice(5,7)) + "/" + Number(date.slice(8));}
function h(value) {
  return String(value ?? "").replace(/[&<>"']/g, mark => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[mark]);
}
function seed() {return window.EngineerDeskData.defaults();}
function load() {
  if(window.PowerDeskCloud?.enabled)return window.EngineerDeskData.read();
  try {
    const raw = localStorage.getItem(storageKey);
    if(raw) {
      const saved = JSON.parse(raw);
      const defaults=seed();
      const needsStaffMigration=(saved.schemaVersion||0)<2;
      const migrateNames=(rows,fallback)=>rows.map(row=>{const base=fallback.find(item=>item.id===row.id);return {...row,nameKo:row.nameKo||base?.nameKo||row.name,nameEn:row.nameEn&&row.nameEn!==row.name?row.nameEn:base?.nameEn||row.nameEn||row.name};});
      const oldPeople=saved.people||defaults.people,people=needsStaffMigration?[...oldPeople,...defaults.people.filter(person=>person.id.startsWith("o")&&!oldPeople.some(row=>row.id===person.id))]:oldPeople;
      const oldSlots=saved.slots||defaults.slots,slots=needsStaffMigration?[...oldSlots,...defaults.slots.filter(slot=>slot.id.startsWith("so")&&!oldSlots.some(row=>row.id===slot.id))]:oldSlots;
      const migrated={...defaults,...saved,schemaVersion:4,slots,people:migrateNames(people,defaults.people),accounts:migrateNames(saved.accounts||defaults.accounts,defaults.accounts),contacts:migrateNames(saved.contacts||defaults.contacts,defaults.contacts)};
      return {...migrated,screenAccess:Object.fromEntries(screenRoles.map(key=>[
        key,{...defaults.screenAccess[key],...saved.screenAccess?.[key]}
      ]))};
    }
  }
  catch (error) {console.warn("미리보기 저장소를 열 수 없습니다.",error);}
  return seed();
}
let storageFailed=false;
async function save() {
  if(role!=="admin"&&!managedPages.some(p=>canWrite(p))) {toast(ui("입력·수정 권한이 없습니다.","No write permission."));return false;}
  const status=document.querySelector('#save-status');status.textContent=ui('저장 중…','Saving…');
  try {await window.EngineerDeskData.write(state);if(cloudMode){state=window.EngineerDeskData.read();role=window.PowerDeskCloud.me.role;loginAccount=window.PowerDeskCloud.me.accountId;}storageFailed=false;status.textContent='';return true;}
  catch(error){storageFailed=true;status.textContent=error.message;toast(error.message);if(cloudMode){document.querySelectorAll('button,input,select').forEach(el=>el.disabled=true);const login=document.createElement('a');login.href=window.PowerDeskCloud.login;login.textContent=' 회사 계정 로그인';const reload=document.createElement('a');reload.href=location.href;reload.textContent=' 새로고침';status.append(login,reload);}return false;}
}
function toast(message) {
  if(storageFailed && /저장|Saved|saved/.test(message)) message=language==="en"?"Not saved in browser. Export a backup.":"브라우저에 저장되지 않았습니다. 데이터 백업을 내려받으세요.";
  const el = document.querySelector("#toast");
  if(language==="en") for(const [ko,en] of [...enText].sort((a,b)=>b[0].length-a[0].length)) message=message.split(ko).join(en);
  el.textContent = message; el.classList.remove("hide");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.add("hide"), 3200);
}
function heading(title, copy, buttons="") {
  return '<div class="heading"><div><h1 id="screen-title">'+title+'</h1><p>'+copy+'</p></div><div class="controls">'+buttons+'</div></div>';
}
function metric(label,value,copy="",bad=false,group="") {
  return '<div class="metric'+(bad?' bad':'')+(group?' '+group:'')+'"><small>'+label+'</small><strong>'+value+'</strong><small>'+copy+'</small></div>';
}
function btn(label,action,kind="") {
  return '<button type="button" class="'+kind+'" data-action="'+action+'">'+label+'</button>';
}
function personName(person) {return language==="en"?(person?.nameEn||person?.name||person?.nameKo||""):(person?.nameKo||person?.name||person?.nameEn||"");}
function accountName(person) {return personName(person);}
function withEnglishName(row) {return {...row,nameKo:row.nameKo||row.name||"",nameEn:row.nameEn||enText.get(row.name)||row.name||""};}
const countryApi=()=>window.PowerDeskCountry;
const countryCodes=["SA","AE","KR"];
function viewScope(){const account=state.accounts.find(a=>a.id===loginAccount);return countryCodes.includes(account?.viewScope)?account.viewScope:"all";}
function activeCountry(){const scope=viewScope();return scope!=="all"?scope:(countryCodes.includes(countryFilter)?countryFilter:"all");}
function scopedCountries(){const active=activeCountry();return active==="all"?countryCodes:[active];}
function inScope(person){const active=activeCountry();return active==="all"||person?.country===active;}
function personInScope(id){return inScope(state.people.find(person=>person.id===id));}
function countryLabel(code){return countryApi()?.label(code,language)||code||"";}
function countryShort(code){const c=countryApi()?.countries?.[code];return c?(language==="en"?c.short[1]:c.short[0]):(language==="en"?"Unassigned":"미지정");}
function weekRule(code){const days=countryApi()?.rule(code).workdays||[1,2,3,4,5];const names=language==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["일","월","화","수","목","금","토"];const off=[0,1,2,3,4,5,6].filter(d=>!days.includes(d));return {work:names[days[0]]+"–"+names[days[days.length-1]],off:off.map(d=>names[d]).join("·")};}
function schedulingEnabled(person){const account=state.accounts.find(a=>a.id===linkedAccount(person));if(!account||account.role==='none'||account.accountEnabled===false)return false;if(!inScope(person))return false;return typeof account.showOnSchedule==='boolean'?account.showOnSchedule:person.showOnSchedule!==false;}
function availability(person) {
  return person.status==="활성"&&schedulingEnabled(person);
}
function syncAdminAccountPerson(account){if(!cloudMode||role!=='admin'||!account?.id)return;let person=state.people.find(p=>(p.accountId??p.id)===account.id);if(!person){person={id:'staff-'+account.id,accountId:account.id};state.people.push(person);}const enabled=account.role!=='none'&&account.accountEnabled!==false,group=['engineer','office'].includes(account.scheduleGroup)?account.scheduleGroup:(account.role==='engineer'?'engineer':'office'),name=account.nameKo||account.name||account.nameEn||'',capacity=Number(account.weeklyCapacity);Object.assign(person,{accountId:account.id,name,nameKo:account.nameKo||name,nameEn:account.nameEn||name,capacity:Number.isFinite(capacity)?Math.min(168,Math.max(0,capacity)):40,status:enabled?'활성':'비활성',engineer:group==='engineer'?'예':'아니요',showOnSchedule:enabled&&account.showOnSchedule===true,country:countryCodes.includes(account.country)?account.country:''});}
function linkedAccount(person) {return person.accountId??person.id;}
function signedInPerson() {
  if(!state.accounts.some(account=>account.id===loginAccount&&account.role!=="none")) return undefined;
  return state.people.find(person=>linkedAccount(person)===loginAccount);
}
function schedulePeople() {
  if(scheduleScope==="mine") {
    const person=signedInPerson();
    return person&&schedulingEnabled(person)?[person]:[];
  }
  return state.people.filter(person=>schedulingEnabled(person)&&(person.status==="활성"||showInactive));
}
function inWeek(date,start) {return date>=start&&date<addDays(start,7);}
function within(date,start,end) {return date>=start&&date<=end;}
function slotEnd(slot) {return slot.endDate||slot.date;}
function absenceEnd(row) {return row.endDate||row.date;}
function dateRangeLabel(start,end) {return start===end?start:start+" ~ "+end;}
function overlaps(firstStart,firstEnd,secondStart,secondEnd) {
  return firstStart<=secondEnd&&secondStart<=firstEnd;
}
function absenceApplies(row,date) {
  if(window.PowerDeskCapacity?.absenceApplies) return window.PowerDeskCapacity.absenceApplies(state,row,date);
  if(!within(date,row.date,absenceEnd(row))) return false;
  if(row.includeWeekends||row.date===absenceEnd(row)) return true;
  const weekday=new Date(date+"T00:00:00Z").getUTCDay();
  return weekday!==0&&weekday!==6;
}
function absencesConflict(left,right) {
  if(!overlaps(left.date,absenceEnd(left),right.date,absenceEnd(right))) return false;
  const first=left.date>right.date?left.date:right.date;
  const last=absenceEnd(left)<absenceEnd(right)?absenceEnd(left):absenceEnd(right);
  for(let offset=0;offset<7;offset++) {
    const date=addDays(first,offset);
    if(date>last) break;
    if(absenceApplies(left,date)&&absenceApplies(right,date)) return true;
  }
  return false;
}
function absenceWeekDays(row,start) {
  const first=row.date>start?row.date:start;
  const weekEnd=addDays(start,6);
  const last=absenceEnd(row)<weekEnd?absenceEnd(row):weekEnd;
  let days=0;
  for(let date=first;date<=last;date=addDays(date,1)) if(absenceApplies(row,date)) days++;
  return days;
}
function slotsInRange(start,endExclusive) {
  return state.slots.flatMap(slot=>{
    const first=slot.date>start?slot.date:start;
    const last=slotEnd(slot)<endExclusive?slotEnd(slot):addDays(endExclusive,-1);
    const occurrence=[];
    for(let date=first;date<=last;date=addDays(date,1)) {
      occurrence.push({...slot,startDate:slot.date,endDate:slotEnd(slot),date});
    }
    return occurrence;
  });
}
function weeklyCapacity(person,start) {
  if(window.PowerDeskCapacity) return window.PowerDeskCapacity.weeklyCapacity(state,person,start);
  const deductedCents=state.absences.filter(row=>row.person===person.id)
    .reduce((sum,row)=>sum+Math.round(row.hours*100)*absenceWeekDays(row,start),0);
  return {deducted:deductedCents/100,available:Math.max(0,Math.round(person.capacity*100)-deductedCents)/100};
}
function slotButton(slot, label=slot.time+" "+slot.name) {
  const category = visit[slot.type]?.css || (slot.type==="교육"?"train":slot.type==="출장"?"trip":slot.type==="내부 업무"?"internal":"");
  const caption = [slot.name,slot.type,slot.hours+"시간/일",slot.startDate&&slot.startDate!==slot.endDate?slot.startDate+" ~ "+slot.endDate:"",slot.type==="계약"&&slot.contractCode&&"계약 "+slot.contractCode,slot.type==="계약"&&slot.projectName,slot.salesperson&&"영업 "+slot.salesperson].filter(Boolean).join(" · ");
  const typeTag={"Before Service":"BS","고객 방문":"방문","내부 업무":"내부"}[slot.type]||slot.type;
  return '<button type="button" class="slot '+category+'" data-action="edit-slot" data-id="'+h(slot.id)+'" title="'+h(caption)+'"><span class="slot-type">'+h(typeTag)+'</span>'+h(label)+'</button>';
}
function scheduleHeader() {
  const scope = '<div class="view-toggle" role="group" aria-label="일정 조회 대상"><button data-action="scope-team" aria-pressed="'+(scheduleScope==="team")+'">전체 일정</button><button data-action="scope-mine" aria-pressed="'+(scheduleScope==="mine")+'">내 일정</button></div>';
  const toggle = '<div class="view-toggle" role="group" aria-label="일정 조회 단위"><button data-action="view-week" aria-pressed="'+(viewMode==="week")+'">주간</button><button data-action="view-month" aria-pressed="'+(viewMode==="month")+'">월간</button></div>';
  const person=signedInPerson();
  return heading(scheduleScope==="mine"?(language==="en"?"My schedule":"내 일정"):(language==="en"?"Team schedule":"전체 직원 일정"),scheduleScope==="mine"?(person?h(personName(person))+(language==="en"?"'s assigned schedule and utilization.":" 님의 배정 일정과 부하율을 확인합니다."):(language==="en"?"No staff member is linked to this account.":"로그인 계정에 연결된 직원을 찾지 못했습니다.")):(language==="en"?"Review team visits and workload utilization.":"팀의 방문 일정과 직원별 부하율을 확인합니다."),
    scope+toggle+(scheduleScope==="team"?btn("주간 리포트","weekly-report"):"")+(role==="admin"?btn("가용 시간 편집","edit-capacity"):"")+(canWrite("schedule")&&schedulePeople().some(availability)?btn("+ 일정 추가","new-slot","primary"):""));
}
function calendarLegend() {
  const inactiveToggle=scheduleScope==="team"?'<label class="muted"><input style="width:auto" id="show-inactive" type="checkbox" '+(showInactive?"checked":"")+'> 비활성 엔지니어 포함</label>':"";
  return '<div class="toolbar"><div class="legend"><span><i class="dot contract"></i>계약</span><span><i class="dot"></i>Before Service · 고객 방문</span><span><i class="dot after"></i>AS</span><span><i class="dot trip"></i>출장</span><span><i class="dot train"></i>교육</span><span><i class="dot internal"></i>내부 업무</span></div>'+inactiveToggle+'</div>';
}
function calendarToolbar(title,monthly=false) {
  if(monthly&&language==="en") title=new Date(title.replace("년 ","-").replace("월","-01")+"T00:00:00Z").toLocaleString("en-US",{month:"long",year:"numeric",timeZone:"UTC"});
  return '<div class="toolbar"><h2>'+h(title)+'</h2><div class="controls">'+btn(monthly?"‹ 저번 달":"‹ 이전","prev")+btn("오늘","today")+btn(monthly?"다음 달 ›":"다음 ›","next")+'</div></div>';
}
function rangeTools() {
  return '<div class="range-tools"><span id="range-label"></span><button type="button" class="hide" id="range-add" data-action="range-add">선택 일정 추가</button></div>';
}
function monthlySchedule() {
  const first = monthStart(selectedDate);
  const end = moveMonth(first,1);
  const visible = new Map(schedulePeople().map(p=>[p.id,personName(p)]));
  const slots = slotsInRange(first,end).filter(slot=>visible.has(slot.person));
  const scheduleCount = new Set(slots.map(slot=>slot.id)).size;
  const categories = new Set(slots.filter(slot=>slot.type==="계약").map(slot=>slot.id)).size;
  const firstCell = weekStart(first);
  const dayCount = Math.round((Date.parse(end)-Date.parse(firstCell))/86400000);
  const rows = Array.from({length:Math.ceil(dayCount/7)},(_,row)=>'<tr>'+Array.from({length:7},(_,col)=>{
    const date=addDays(firstCell,row*7+col);
    if(date<first||date>=end) return '<td class="month-blank"></td>';
    const daySlots=slots.filter(slot=>slot.date===date).sort((a,b)=>a.time.localeCompare(b.time));
    return '<td data-calendar-date="'+date+'" class="'+(date===selectedDate?"selected-day":"")+'"><button class="month-day" data-action="select-day" data-date="'+date+'" aria-pressed="'+(date===selectedDate)+'"><strong>'+Number(date.slice(8))+'</strong><small>'+daySlots.length+'건</small></button>'+daySlots.slice(0,2).map(slot=>slotButton(slot,visible.get(slot.person)+" · "+slot.name)).join("")
      +(daySlots.length>2?'<button class="add-slot" data-action="select-day" data-date="'+date+'">+'+(daySlots.length-2)+'건</button>':"")+'</td>';
  }).join("")+'</tr>').join("");
  const daySlots=slots.filter(slot=>slot.date===selectedDate).sort((a,b)=>a.time.localeCompare(b.time));
  screen.innerHTML=scheduleHeader()+'<div class="metrics">'+metric("월간 일정",scheduleCount+"건")+metric("월간 예약 시간",formatHours(slots.reduce((sum,slot)=>sum+slot.hours,0))+"시간")+metric("계약 방문",categories+"건")+'</div>'
    +'<div class="panel">'+calendarToolbar(first.slice(0,4)+"년 "+Number(first.slice(5,7))+"월",true)+calendarLegend()
    +'<div class="table-wrap"><table class="calendar month-grid"><thead><tr>'+(language==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["일","월","화","수","목","금","토"]).map(day=>'<th scope="col">'+day+'</th>').join("")+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+rangeTools()+'</div>'
    +'<div class="panel"><div class="toolbar"><h2>'+shortDay(selectedDate)+' 일정</h2>'+(schedulePeople().some(availability)?btn("+ 선택일 일정 추가","new-slot"):"")+'</div>'
    +table(["시작","직원","일정","유형","계약 코드","프로젝트 이름","영업 담당자","상세"],daySlots.map(slot=>'<tr><td>'+h(slot.time)+'</td><td>'+h(visible.get(slot.person))+'</td><td class="title-cell">'+h(slot.name)+'</td><td>'+h(slot.type)+'</td><td>'+h(slot.type==="계약"?slot.contractCode||"—":"—")+'</td><td>'+h(slot.type==="계약"?slot.projectName||"—":"—")+'</td><td>'+h(slot.salesperson||"—")+'</td><td>'+editButton("edit-slot",slot.id)+'</td></tr>').join(""))+'</div>';
  paintSelection();
}
function weeklyDashboard(start) {
  const visible = schedulePeople();
  const dates = Array.from({length:7},(_,i)=>addDays(start,i));
  const booked = slotsInRange(start,addDays(start,7));
  const byPerson = visible.map(person=> {
    const slots = booked.filter(slot=>slot.person===person.id);
    const absences=state.absences.filter(row=>row.person===person.id&&absenceWeekDays(row,start)>0);
    return {...person,slots,absences,hours:slots.reduce((total,slot)=>total+slot.hours,0),...weeklyCapacity(person,start)};
  });
  const utilizationForSort=person=>person.available>0?person.hours/person.available:-1;
  byPerson.sort((a,b)=>{
    const groupOrder=Number(b.engineer==="예")-Number(a.engineer==="예");
    if(groupOrder) return groupOrder;
    return utilizationForSort(b)-utilizationForSort(a)||personName(a).localeCompare(personName(b),language);
  });
  return {dates,byPerson,hours:byPerson.reduce((sum,person)=>sum+person.hours,0),net:byPerson.reduce((sum,person)=>sum+person.available,0),over:byPerson.filter(person=>person.hours>person.available).length};
}
function schedule() {
  if(viewMode==="month") {monthlySchedule();return;}
  const {dates,byPerson,hours,net,over}=weeklyDashboard(week);
    const weekdays = language==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["일","월","화","수","목","금","토"];
  const renderStaffRow = person=>{
    const load = person.available>0?Math.round(person.hours/person.available*100):0;
    const overflow = person.hours>person.available;
    const dayCells = dates.map(date=>{
      const daySlots = person.slots.filter(slot=>slot.date===date).sort((a,b)=>a.time.localeCompare(b.time));
      const items = daySlots.map(slot=>slotButton(slot)).join("");
      const add = "";
      const absence=person.absences.find(row=>absenceApplies(row,date));
      const badge=absence?'<span class="absence-chip">'+h(canOpen("attendance")?absence.type:"가용 시간 조정")+' −'+formatHours(absence.hours)+'h</span>':"";
      const target=person.status==="활성"?' tabindex="0" data-calendar-date="'+date+'" data-calendar-person="'+h(person.id)+'"':"";
      const info=(person.days||[]).find(day=>day.date===date);
      const holidayChip=info?.holidayName?'<span class="holiday-chip">'+(language==="en"?"Holiday · ":"공휴일 · ")+h(info.holidayName)+'</span>':"";
      const countryTag=person.engineer==="예"&&info?.country&&info.country!==person.country?'<span class="country-tag" title="'+h(countryLabel(info.country))+'">'+h(countryShort(info.country))+'</span>':"";
      const dayClass=[date===selectedDate?"selected-day":"",info&&!info.workday?"off-day":"",info?.holidayName?"holiday-day":""].filter(Boolean).join(" ");
      return '<td'+target+' class="'+dayClass+'"'+(info&&!info.workday?' title="'+h(countryLabel(info.country)+(language==="en"?" rest day":" 휴무일"))+'"':"")+'>'+countryTag+holidayChip+badge+items+add+'</td>';
    }).join("");
    const displayName=personName(person);
    return '<tr><th scope="row"><div class="person"><div>'+h(displayName)+'<br><small>'+h(countryShort(person.country))+' · '+(language==="en"?"Capacity ":"기준 ")+formatHours(person.capacity)+(language==="en"?"h":"시간")+(person.status==="활성"?"":language==="en"?" · Inactive":" · 비활성")+'</small></div></div></th>'+dayCells+'<td><div class="load-value"><strong class="'+(overflow?"over":"")+'">'+(person.available>0?load+"%":overflow?(language==="en"?"0h available":"가용 0h"):"—")+'</strong><small>'+(language==="en"?"Booked ":"배정 ")+formatHours(person.hours)+'h</small></div>'+(role==='admin'?'<button type="button" class="available-duration capacity-edit-link" data-action="edit-capacity" data-person="'+h(person.id)+'" aria-label="'+h(personName(person)+' 가용 시간 편집')+'">'+formatCapacity(person.available)+'</button>':'<span class="available-duration">'+formatCapacity(person.available)+'</span>')+'<div class="bar '+(overflow?"over":"")+'" aria-hidden="true"><b style="width:'+(overflow?100:Math.min(load,100))+'%"></b></div>'+(person.deducted?'<small class="load-note">'+(language==="en"?"Attendance deduction ":"근태 차감 ")+formatHours(person.deducted)+(language==="en"?"h":"시간")+'</small>':"")+'</td></tr>';
  };
  const staffGroups = [
    {engineer:true,theme:"engineer-group",label:language==="en"?"Engineers":"엔지니어"},
    {engineer:false,theme:"office-group",label:language==="en"?"Office staff":"사무직"}
  ];
  const staffRows=staffGroups.map(({engineer,theme,label})=>{
    const members=byPerson.filter(person=>(person.engineer==="예")===engineer);
    if(!members.length) return "";
    return '<tbody class="'+theme+'"><tr class="staff-group-heading"><th scope="rowgroup" colspan="9">'+label+'</th></tr>'
      +members.map(renderStaffRow).join("")+'</tbody>';
  }).join("");
  const allEngineers=state.people.filter(person=>person.engineer==="예"&&schedulingEnabled(person)),availableEngineers=allEngineers.filter(availability).length;
  const utilization=isEngineer=>{const staff=state.people.filter(person=>person.status==="활성"&&schedulingEnabled(person)&&(person.engineer==="예")===isEngineer);const capacity=staff.reduce((sum,person)=>sum+weeklyCapacity(person,week).available,0);const assigned=slotsInRange(week,addDays(week,7)).filter(slot=>staff.some(person=>person.id===slot.person)).reduce((sum,slot)=>sum+slot.hours,0);return {percent:capacity?Math.round(assigned/capacity*100):0,assigned,capacity};};
  const engineerLoad=utilization(true),officeLoad=utilization(false);
  const engineerCard=metric(language==="en"?"Engineer utilization":"엔지니어 부하율",
    engineerLoad.percent+"%",formatHours(engineerLoad.assigned)+" / "+formatHours(engineerLoad.capacity)+"h",false,"engineer-group");
  const officeCard=metric(language==="en"?"Office utilization":"사무직 부하율",
    officeLoad.percent+"%",formatHours(officeLoad.assigned)+" / "+formatHours(officeLoad.capacity)+"h",false,"office-group");
  screen.innerHTML = scheduleHeader()
    + '<div class="metrics five">'+metric(language==="en"?"Available engineers":"가용 엔지니어",availableEngineers+" / "+allEngineers.length,language==="en"?"Available / total":"가용 / 전체",false,"engineer-group")+engineerCard+officeCard+metric(language==="en"?"Available capacity":"주간 가용 시간",formatHours(net)+(language==="en"?"h":"시간"),language==="en"?formatHours(net/workdayHours)+" days · 1 day = "+workdayHours+" hours":formatHours(net/workdayHours)+"일 · 1일 = "+workdayHours+"시간")+metric(language==="en"?"Over capacity":"가용 시간 초과",over+(language==="en"?" people":"명"),language==="en"?"Based on attendance":"근태 반영 기준",over>0)+'</div>'
    + '<div class="panel">'+calendarToolbar(week.replaceAll("-",".")+' – '+shortDay(dates[6]))+calendarLegend()
    + '<div class="table-wrap"><table class="calendar week-grid"><thead><tr><th scope="col">'+(language==="en"?"Staff":"직원")+'</th>'
    + dates.map((date,i)=>'<th scope="col" class="'+(date===selectedDate?"selected-day":"")+'"><button data-action="select-day" data-date="'+date+'" aria-pressed="'+(date===selectedDate)+'">'+weekdays[i]+'<small>'+shortDay(date)+'</small></button></th>').join("")
    + '<th scope="col">부하율 · 가용 시간/일</th></tr></thead>'+(staffRows||'<tbody><tr><td colspan="9" class="empty">'+(language==="en"?"No staff to display.":"표시할 직원이 없습니다.")+'</td></tr></tbody>')+'</table></div>'
    + rangeTools()+'<p class="footnote">주간 가용 시간 = 국가별 근무일 기준 시간 − 공휴일 − 근태 차감 + 관리자 날짜별 조정. 부하율 = 배정 시간 ÷ 근태 반영 가용 시간. 회색 칸은 해당 국가 휴무일입니다(사우디 금·토, UAE·한국 토·일).</p></div>';
  paintSelection();
}
function attendance() {
  const C=countryApi();
  const rows=state.absences.filter(row=>personInScope(row.person)&&absenceWeekDays(row,week)>0).sort((a,b)=>a.date.localeCompare(b.date));
  const names=new Map(state.people.map(person=>[person.id,personName(person)]));
  const staff=state.people.filter(person=>availability(person));
  const capacityRows=staff.map(person=>({id:person.id,person:personName(person),country:person.country,engineer:person.engineer==="예",...weeklyCapacity(person,week)}));
  const canEditCountry=role==="admin"&&viewScope()==="all";
  const countryCell=row=>(canEditCountry?'<select class="country-inline" data-person-country="'+h(row.id)+'" aria-label="'+h(row.person+' '+ui('근무 국가','work country'))+'">'+[["",ui("미지정","Unassigned")],...countryCodes.map(c=>[c,countryLabel(c)])].map(([v,l])=>'<option value="'+v+'"'+(v===(row.country||"")?" selected":"")+'>'+h(l)+'</option>').join("")+'</select>':h(countryLabel(row.country)))+(row.engineer?'<small class="account-subtitle">'+ui('현장 위치 우선','Site location first')+'</small>':'');
  const workCell=row=>{const work=(row.days||[]).filter(day=>day.workday);const counts=new Map();work.forEach(day=>counts.set(day.country,(counts.get(day.country)||0)+1));const detail=counts.size>1?[...counts].map(([c,n])=>countryShort(c)+" "+n):[weekRule([...counts.keys()][0]??row.country).work];return work.length+(language==="en"?" days":"일")+'<small class="account-subtitle">'+h(detail.join(" · "))+'</small>';};
  const year=holidayYear||week.slice(0,4);
  const holidays=(state.holidays||[]).filter(row=>scopedCountries().includes(row.country)&&row.date.startsWith(year));
  const dayNames=language==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["일","월","화","수","목","금","토"];
  const rules='<div class="country-rules">'+scopedCountries().map(c=>{const rule=weekRule(c);const count=(state.holidays||[]).filter(row=>row.country===c&&row.date.startsWith(year)).length;return '<div class="country-rule"><strong>'+h(countryLabel(c))+'</strong><span>'+h(rule.work)+ui(' 근무',' work')+' · '+h(rule.off)+ui(' 휴무',' off')+'</span><small>'+year+ui('년 공휴일 ','  holidays: ')+count+ui('건','')+'</small></div>';}).join("")+'</div>';
  const yearToggle='<div class="view-toggle" role="group" aria-label="'+ui('공휴일 연도','Holiday year')+'">'+[Number(week.slice(0,4)),Number(week.slice(0,4))+1].map(y=>'<button type="button" data-holiday-year="'+y+'" aria-pressed="'+(String(y)===year)+'">'+y+'</button>').join("")+'</div>';
  const holidayForm=role==="admin"?'<form id="holiday-form" class="holiday-form"><label class="field">'+ui('국가','Country')+'<select name="country">'+scopedCountries().map(c=>'<option value="'+c+'">'+h(countryLabel(c))+'</option>').join("")+'</select></label><label class="field">'+ui('날짜','Date')+'<input name="date" type="date" required value="'+h(week)+'"></label><label class="field">'+ui('공휴일 이름','Holiday name')+'<input name="name" type="text" required maxlength="80" placeholder="'+h(ui('예: 이드 알피트르 (Eid al-Fitr)','e.g. Eid al-Fitr'))+'"></label><button type="submit" class="primary">'+ui('공휴일 추가','Add holiday')+'</button></form>':'';
  screen.innerHTML=heading("근태 관리",ui("휴가·반차와 국가별 근무일·공휴일을 반영해 각 주의 가용 시간을 계산합니다.","Leave, country workweeks and public holidays are reflected in weekly capacity."),(canWrite("attendance")?btn("+ 근태 추가","new-absence","primary"):"")+(role==="admin"?btn("가용 시간 편집","edit-capacity"):""))
    +'<div class="panel">'+calendarToolbar(week+" ~ "+addDays(week,6))
    +table(["근태 기간","직원","근태 유형","하루 차감","이번 주 차감","메모","상세"],rows.map(row=>{
      const days=absenceWeekDays(row,week);
      return '<tr><td>'+h(dateRangeLabel(row.date,absenceEnd(row)))+'</td><td class="title-cell">'+h(names.get(row.person)||"—")+'</td><td>'+h(row.type)+'</td><td>'+formatHours(row.hours)+'시간</td><td>'+formatHours(row.hours*days)+'시간 <small>('+days+'일)</small></td><td>'+h(row.notes)+'</td><td>'+editButton("edit-absence",row.id)+'</td></tr>';
    }).join(""))+'</div>'
    +'<div class="panel"><div class="toolbar"><h2>근태 반영 주간 가용 시간</h2>'+(activeCountry()!=="all"?'<span class="pill gray">'+h(countryLabel(activeCountry()))+'</span>':'')+'</div>'
    +table(["직원",ui("근무 국가","Work country"),ui("이번 주 근무일","Workdays this week"),"기준 시간",ui("공휴일 차감","Holiday deduction"),"근태 차감","관리자 조정","가용 시간/일",...(role==="admin"?["편집"]:[])],capacityRows.map(row=>'<tr><td class="title-cell">'+h(row.person)+'</td><td>'+countryCell(row)+'</td><td>'+workCell(row)+'</td><td>'+formatHours(row.base)+'시간</td><td>'+formatHours(row.holiday||0)+'시간</td><td>'+formatHours(row.deducted)+'시간</td><td>'+formatHours(row.adjusted||0)+'시간</td><td class="title-cell">'+formatCapacity(row.available)+'</td>'+(role==="admin"?'<td><button type="button" data-action="edit-capacity" data-person="'+h(row.id)+'">편집</button></td>':"")+'</tr>').join(""))
    +'<p class="footnote">'+ui('주간 가용 시간 = 기준 시간 − 공휴일 차감 − 근태 차감 + 관리자 날짜별 조정. 1일 = '+workdayHours+'시간. 엔지니어는 그날 일정의 현장 위치(지도 좌표, 없으면 출장 국가 입력값) 국가의 근무일·공휴일을, 사무직은 위에서 고른 근무 국가를 따릅니다. 미지정은 월–금 근무로 계산합니다.','Weekly capacity = base − holidays − leave + admin adjustments. Engineers follow the country of that day’s site location; office staff follow the selected work country. Unassigned staff use Mon–Fri.')+'</p></div>'
    +'<div class="panel"><div class="toolbar"><h2>'+ui('국가별 근무일 · 공휴일','Country workweeks and holidays')+'</h2>'+yearToggle+'</div>'+rules+holidayForm
    +table([ui("국가","Country"),ui("날짜","Date"),ui("요일","Day"),ui("공휴일","Holiday"),...(role==="admin"?[ui("관리","Manage")]:[])],holidays.map(row=>'<tr><td>'+h(countryLabel(row.country))+'</td><td>'+h(row.date)+'</td><td>'+dayNames[new Date(row.date+"T00:00:00Z").getUTCDay()]+'</td><td class="title-cell">'+h(row.name)+'</td>'+(role==="admin"?'<td><button type="button" data-holiday-delete="'+h(row.id)+'">'+ui('삭제','Delete')+'</button></td>':'')+'</tr>').join(""))
    +'<p class="footnote">'+ui('라마단 종료 명절(이드 알피트르), 희생제(이드 알아드하), 설·추석처럼 음력·이슬람력 공휴일은 매년 날짜가 바뀌므로 정부 발표 후 추가해 주세요. 공휴일이 근무일과 겹치면 그날 기준 시간이 0시간이 됩니다.','Lunar and Islamic holidays (Eid al-Fitr, Eid al-Adha, Seollal, Chuseok) move every year; add them after the official announcement. A holiday on a workday sets that day’s base hours to zero.')+'</p></div>';
}
function formatHours(value) {return Number(value.toFixed(2)).toLocaleString(language==="en"?"en-US":"ko-KR");}
function formatCapacity(hours) {return language==="en"?formatHours(hours)+"h / "+formatHours(hours/workdayHours)+" days":formatHours(hours)+"시간 / "+formatHours(hours/workdayHours)+"일";}
function table(headers,rows) {
  return '<div class="table-wrap"><table class="data"><thead><tr>'+headers.map(header=>'<th scope="col">'+header+'</th>').join("")+'</tr></thead><tbody>'+(rows||'<tr><td colspan="'+headers.length+'" class="empty">표시할 항목이 없습니다.</td></tr>')+'</tbody></table></div>';
}
function editButton(action,id) {return '<button data-action="'+action+'" data-id="'+h(id)+'">열기</button>';}
function contacts() {
  screen.innerHTML = heading("고객 연락처","고객 연락처를 등록하고 검색합니다.",(canWrite("contacts")?btn("샘플 명함","scan")+btn("+ 연락처 추가","new-contact","primary"):""))
    + '<div class="panel"><div class="toolbar"><input class="search" id="contact-search" type="search" aria-label="고객 검색" placeholder="이름 · 회사 · 이메일 검색" value="'+h(contactTerm)+'"></div><div id="contact-list"></div></div>';
  contactList();
}
function contactList() {
  const term = contactTerm.trim().toLowerCase();
  const rows = state.contacts.filter(contact=>[contact.nameKo,contact.nameEn,contact.company,contact.email].some(value=>(value||"").toLowerCase().includes(term)));
  document.querySelector("#contact-list").innerHTML = table(["이름","회사","직함","이메일","전화","상세"],rows.map(contact=>'<tr><td class="title-cell">'+h(personName(contact))+'</td><td>'+h(contact.company)+'</td><td>'+h(contact.job)+'</td><td>'+h(contact.email)+'</td><td>'+h(contact.phone||contact.mobile)+'</td><td>'+editButton("edit-contact",contact.id)+'</td></tr>').join(""));
}
function changes() {
  const active = state.changes.filter(change=>change.status==="진행 중").length;
  const rows = state.changes.filter(change=>changeFilter==="전체"||change.status===changeFilter).sort((a,b)=>a.due.localeCompare(b.due));
  screen.innerHTML = heading("주간 변화관리","변경 사항과 조치 결과를 기록하고 검토 기한을 확인합니다.",btn("알림 메일 미리보기","reminder")+(canWrite("changes")?btn("+ 항목 추가","new-change","primary"):""))
    + '<div class="panel"><div class="toolbar"><div><h2>검토 항목</h2><small>진행 중 '+active+'건 · 매주 월요일 09:00 한국 시간</small></div><label>상태 <select id="change-filter" style="width:auto">'+options(["전체","진행 중","완료"],changeFilter)+'</select></label></div>'
    + table(["항목","담당자","검토 기한","상태","상세"],rows.map(change=>'<tr><td class="title-cell">'+h(change.name)+'</td><td>'+h(change.email)+'</td><td>'+h(change.due)+'</td><td><span class="pill '+(change.status==="완료"?"":change.due<today()?"warn":"gray")+'">'+h(change.status)+'</span></td><td>'+editButton("edit-change",change.id)+'</td></tr>').join(""))+'</div>';
}
function notices() {
  const visible=state.notices.filter(item=>role==="admin"||(item.status==="게시"&&(!item.startDate||item.startDate<=today())&&(!item.endDate||item.endDate>=today())&&(item.audience==="전체"||(item.audience==="엔지니어"&&role==="engineer")||(item.audience==="사무직"&&role==="office")))).sort((a,b)=>Number(Boolean(b.pinned))-Number(Boolean(a.pinned))||b.startDate.localeCompare(a.startDate));
  screen.innerHTML=heading("공지사항","직원에게 공유할 공지사항을 등록하고 게시 기간과 대상을 관리합니다.",canWrite("notices")?btn("+ 공지 작성","new-notice","primary"):"")
    +'<div class="panel"><div class="toolbar"><h2>공지사항 목록</h2><small>'+visible.length+'건</small></div>'
    +(visible.length?visible.map(item=>'<article class="notice-card"><div class="toolbar"><h3>'+h(item.title)+'</h3><div class="controls">'+(item.pinned?'<span class="notice-pinned">중요</span>':"")+'<span class="pill '+(item.status==="게시"?"":"gray")+'">'+h(item.status)+'</span>'+editButton("edit-notice",item.id)+'</div></div><div class="notice-meta"><span>대상: '+h(item.audience)+'</span><span>게시 기간: '+h(item.startDate||"—")+(item.endDate?" ~ "+h(item.endDate):" ~ 종료일 없음")+'</span><span>작성자: '+h(item.author||"—")+'</span></div><p class="notice-body">'+h(item.body)+'</p></article>').join(""):'<p class="empty">표시할 공지사항이 없습니다.</p>')+'</div>';
}
function canOpen(screen,accessRole=role) {
  if(!Object.hasOwn(titles,screen)) return false;
  if(accessRole==="admin") return true;
  return managedPages.includes(screen)&&state.screenAccess[accessRole]?.[screen]===true;
}
function canWrite(screen,accessRole=role) {
  if(accessRole==="viewer") return canOpen(screen,accessRole)&&state.screenWrite?.viewer?.[screen]===true;
  return accessRole==="admin" || (canOpen(screen,accessRole) && state.screenWrite?.[accessRole]?.[screen]!==false);
}
function canExportBackup(accessRole=role){return accessRole==="admin"||state.screenAccess?.[accessRole]?.backup===true;}
function canEditSlot(row) {
  return canWrite("schedule") && (role==="admin" || (!!signedInPerson() && (!row || row.person===signedInPerson().id)));
}
function screenPermissions() {
  const rows=managedPages.map(screen=>'<tr><td class="title-cell">'+h(titles[screen])+'</td><td>조회 · 입력/수정 · 삭제</td>'+screenRoles.map(key=>'<td>'+["read","write"].map(kind=>'<label class="permission"><input type="checkbox" data-permission-page="'+screen+'" data-permission-role="'+key+'" data-permission-kind="'+kind+'" aria-label="'+h(roles[key]+" "+titles[screen]+(kind==="read"?" 조회":" 입력 수정"))+'"'+((kind==="read"?canOpen(screen,key):canWrite(screen,key))?" checked":"")+'><span>'+(kind==="read"?"조회":"입력·수정")+'</span></label> ').join("")+'</td>').join("")+'</tr>').join("");
  const backupRow='<tr><td class="title-cell">'+ui('데이터 백업','Data backup')+'</td><td>허용</td>'+screenRoles.map(key=>'<td><label class="permission"><input type="checkbox" data-permission-page="backup" data-permission-role="'+key+'" data-permission-kind="read" aria-label="'+h(roles[key]+' 데이터 백업')+'"'+(canExportBackup(key)?' checked':'')+'><span>'+ui('백업','Export')+'</span></label></td>').join('')+'</tr>';
  const adminRow='<tr><td class="title-cell">권한 관리</td><td><span class="pill">허용</span></td>'+screenRoles.map(()=>'<td><span class="pill gray">제한</span></td>').join('')+'</tr>';
  return '<div class="panel"><div class="toolbar"><div><h2>화면별 권한</h2><small>일정 입력·수정은 일반 사용자 본인 일정에 적용됩니다.</small></div></div>'+table(["화면","관리자",...screenRoles.map(key=>roles[key])],rows+backupRow+adminRow)+'<p class="footnote">'+ui('관리자가 역할별 조회·입력/수정 권한을 자유롭게 설정할 수 있습니다. 입력·수정을 켜면 조회도 켜지고, 조회를 끄면 입력·수정도 꺼집니다. 삭제와 권한 관리·백업 불러오기는 관리자 전용입니다.','Administrators configure read and write rights for each role. Write enables read; disabling read also disables write. Deletion, access administration and backup import remain admin-only.')+'</p></div>';
}
function access() {
 state=window.EngineerDeskData.normalize(state);const connected=window.PowerDeskM365?.isConfigured?.()===true;const m365Count=state.accounts.filter(a=>a.source==='m365').length;
 screen.innerHTML=heading(mapText('사용자 관리','User management'),mapText('조직도에서 사용자를 찾아 등록하고 역할·근무 국가·조회 범위를 관리합니다.','Find users in the organization directory and manage roles, countries and view scopes.'),btn(cloudMode?'+ 사용자 추가':'+ M365 사용자 등록','new-account','primary')+(cloudMode?btn('직접 입력','manual-account'):btn('M365 연결 설정','m365-settings')+'<a class="viewer-preview-link" href="./?view=viewer" target="_blank" rel="noopener">'+mapText('뷰어 화면 미리보기','Preview viewer dashboard')+'</a>'))
 +'<div class="panel"><div class="toolbar"><h2>'+mapText('사용자','Users')+'</h2><small>'+(cloudMode?mapText('등록 사용자 '+state.accounts.length+'명 · 조직도에서 추가 '+state.accounts.filter(a=>a.source==='directory').length+'명','Registered '+state.accounts.length+' · From directory '+state.accounts.filter(a=>a.source==='directory').length):mapText('전체 '+state.accounts.length+'명 · M365 확인 '+m365Count+'명','Total '+state.accounts.length+' · M365 verified '+m365Count))+'</small></div>'
 +'<p class="registry-note">'+(cloudMode?mapText('사용자 추가에서 조직도 이름·부서·이메일로 검색해 선택하세요. 자료 기준일은 검색창에서 확인할 수 있습니다. 검색에 없는 사용자는 직접 입력할 수 있습니다.','Use Add user to search by directory name, department or email. The data date is shown in the picker. Unlisted users can be entered manually.'):connected?mapText('M365 검색·선택으로 등록합니다. 예시/기존 계정은 M365 확인 계정과 구분됩니다.','Register by selecting an M365 directory profile. Sample and legacy accounts are marked separately.'):mapText('M365 미연결 · 실제 한화파워 인원 조회에는 조직 앱 연결 설정이 필요합니다. 아래 예시/기존 계정은 M365 확인 전 데이터입니다.','M365 is not connected. Organization app configuration is required for real directory lookup. Sample/legacy entries below are not M365-verified.'))+'</p><div class="registry-table">'
 +table([mapText('이름','Name'),mapText('회사 로그인 이메일','Company sign-in email'),mapText('역할','Role'),mapText('근무 국가 · 조회 범위','Country · view scope'),mapText('편집','Edit'),mapText('일정·부하율 표시','Show schedule / utilization')],state.accounts.filter(account=>viewScope()==="all"||account.country===viewScope()).map(account=>{const checked=account.showOnSchedule===true;const sourceLabel=cloudMode?(account.source==='directory'?mapText('조직도에서 선택','Selected from directory'):mapText('회사 계정 등록','Registered corporate account')):account.source==='m365'?mapText('M365 확인','M365 verified'):account.source==='sample'?mapText('예시 계정','Sample account'):mapText('기존 계정 · 확인 전','Legacy · unverified');return '<tr><td class="title-cell">'+h(accountName(account))+(account.department?'<small class="account-subtitle">'+h(account.department)+'</small>':'')+'</td><td>'+h(account.email)+'<small class="account-subtitle">'+h(sourceLabel)+'</small></td><td><span class="pill '+(account.role==='none'?'gray':'')+'">'+h(roles[account.role])+'</span></td><td>'+h(countryLabel(account.country))+'<small class="account-subtitle">'+h(account.viewScope&&account.viewScope!=='all'?mapText(countryLabel(account.viewScope)+'만 조회','Only '+countryLabel(account.viewScope)):mapText('전체 국가 조회','All countries'))+'</small></td><td>'+editButton('edit-account',account.id)+'</td><td><input class="schedule-visibility-toggle" type="checkbox" data-schedule-account="'+h(account.id)+'" aria-label="'+h(accountName(account)+' '+mapText('일정·부하율 표시','Show schedule / utilization'))+'"'+(checked?' checked':'')+(account.role==='none'||account.accountEnabled===false?' disabled':'')+'></td></tr>';}).join(''))+'</div><p class="footnote">'+mapText('체크한 사용자만 일정표와 부하율 집계에 포함됩니다. 체크를 해제해도 기존 일정·근태·위치 기록은 삭제되지 않습니다.','Only checked users appear in calendars and utilization totals. Unchecking does not delete schedules, attendance or location records.')+'</p></div>'
 +screenPermissions()+'<details class="panel role-history"><summary>'+mapText('역할 변경 이력','Role change history')+'</summary>'+(state.log.length?state.log.map(item=>'<p class="access-notice">'+h(item.name)+' · '+h(roles[item.role])+'<br><small>'+h(item.time)+'</small></p>').join(''):'<p class="empty">'+mapText('변경 이력이 없습니다.','No change history.')+'</p>')+'</details>';
}
function openOrganizationUserPicker(){if(role!=="admin")return;const api=window.PowerDeskUserDirectory;if(!api){toast(ui("조직도 검색 모듈을 불러오지 못했습니다. 새로고침하세요.","Directory search module unavailable. Reload."));return;}api.open({openDialog:showAppDialog,getState:()=>state,isAdmin:()=>role==="admin",language,onManual:openManualUserRegistration,onRegistered:fresh=>{state=window.EngineerDeskData.normalize(fresh.state);role=fresh.me.role;loginAccount=fresh.me.accountId;render();toast(ui("조직도 사용자를 등록했습니다.","Directory user registered."));}});}
function options(values,selected) {
  return values.map(value=>{
    const [key,label] = Array.isArray(value)?value:[value,value];
    return '<option value="'+h(key)+'"'+(key===selected?" selected":"")+'>'+h(label)+'</option>';
  }).join("");
}
function field(key,label,value="",type="text",extra="") {
  const body = type==="textarea" ? '<textarea name="'+key+'" '+extra+'>'+h(value)+'</textarea>'
    : '<input name="'+key+'" type="'+type+'" value="'+h(value)+'" '+extra+'>';
  return '<label class="field'+(type==="textarea"?" full":"")+'">'+label+body+'</label>';
}
function selectField(key,label,values,selected,required=false) {
  return '<label class="field">'+label+'<select name="'+key+'"'+(required?" required":"")+'>'+options(values,selected)+'</select></label>';
}
function businessCountryField(collection,row){if(!cloudMode||!['contacts','changes','notices'].includes(collection))return '';const scope=viewScope(),account=state.accounts.find(a=>a.id===loginAccount),chosen=countryCodes.includes(scope)?scope:row.country||account?.country||(countryCodes.includes(activeCountry())?activeCountry():'');const choices=countryCodes.includes(scope)?[[scope,countryLabel(scope)]]:[['',ui('국가 선택','Select country')],...countryCodes.map(c=>[c,countryLabel(c)])];return selectField('country',ui('등록 국가','Record country'),choices,chosen,true);}
function assignBusinessCountry(collection,data){if(!cloudMode||!['contacts','changes','notices'].includes(collection))return true;const scope=viewScope();if(countryCodes.includes(scope))data.country=scope;if(!countryCodes.includes(data.country)){const account=state.accounts.find(a=>a.id===loginAccount);data.country=countryCodes.includes(account?.country)?account.country:(countryCodes.includes(activeCountry())?activeCountry():'');}return countryCodes.includes(data.country);}
const formNames = {slots:"일정",absences:"근태",contacts:"연락처",changes:"변화관리 항목",notices:"공지사항",accounts:"사용자 설정",people:"일정용 인원"};
function openForm(collection,row={}) {
  const target={slots:"schedule",absences:"attendance",contacts:"contacts",changes:"changes",notices:"notices"}[collection];
  if(target&&!canOpen(target)){toast(ui("조회 권한이 없습니다.","No read permission."));return;}
  const editable=target ? (collection==="slots"?canEditSlot(row.id?row:null):canWrite(target)) : role==="admin";
  if(!editable&&!row.id) {toast("입력 권한이 없습니다.");return;}
  const fields = {
    slots:()=>selectField("person","엔지니어",[["","엔지니어 선택"],...(role==="admin"?state.people:state.people.filter(person=>person.id===signedInPerson()?.id||person.id===row.person)).filter(person=>(person.status==="활성"&&schedulingEnabled(person))||person.id===row.person).map(person=>[person.id,personName(person)])],row.person||(role!=="admin"?signedInPerson()?.id:"")||"",true)
      +field("name","일정 제목",row.name,"text","required maxlength=150")
      +field("date","시작일",row.date||selectedDate,"date","required")+field("endDate","종료일",slotEnd(row)||selectedDate,"date","required")
      +selectField("type","방문·업무 유형",row.type&&!workTypes.includes(row.type)?[...workTypes,row.type]:workTypes,row.type||"Before Service")+field("time","시작 시각",row.time||"09:00","time","required")
      +field("hours","하루 예약 시간",row.hours||2,"number",'required min="1" max="24" step="1" inputmode="numeric"')
      +field("site","공장 이름",row.site,"text","maxlength=150")
      +field("equipmentSerial","장비 시리얼 번호",row.equipmentSerial,"text","maxlength=200")
      +field("compressorCount","대상 압축기 대수",row.compressorCount??"","number",'min="0" step="1"')
      +field("salesperson","영업 담당자",row.salesperson,"text","maxlength=100")
      +field("contractCode","계약 코드",row.contractCode,"text","maxlength=100")
      +field("projectCode","프로젝트 코드",row.projectCode,"text","maxlength=100")
      +field("projectName","프로젝트 이름",row.projectName,"text","maxlength=150")
      +locationFields(row,editable),
    absences:()=>selectField("person","직원",state.people.filter(person=>(person.status==="활성"&&inScope(person))||person.id===row.person).map(person=>[person.id,personName(person)]),row.person)
      +selectField("type","근태 유형",Object.keys(absenceTypes),row.type||"휴가")
      +field("date","시작일",row.date||selectedDate,"date","required")
      +field("endDate","종료일",absenceEnd(row)||selectedDate,"date","required")
      +field("hours","하루 차감 시간",row.hours??8,"number",'required min="0.01" max="24" step="0.01"')
      +'<label class="permission"><input name="includeWeekends" type="checkbox" value="1"'+(row.includeWeekends?" checked":"")+'> 기간에 휴무일 포함 (주말·공휴일)</label>'
      +field("notes","메모",row.notes,"textarea","maxlength=500"),
    contacts:()=>field("nameKo","이름 (한국어)",row.nameKo||row.name,"text","maxlength=100")+field("nameEn","Name (English)",row.nameEn||row.name,"text","maxlength=100")+field("company","회사",row.company)+field("department","부서",row.department)
      +field("job","직함",row.job)+field("email","이메일",row.email,"email")+field("phone","회사 전화",row.phone,"tel")
      +field("mobile","휴대전화",row.mobile,"tel")+field("fax","팩스",row.fax,"tel")+field("website","웹사이트",row.website)
      +field("address","주소",row.address)+field("notes","명함 인식 원문 / 메모",row.notes,"textarea"),
    changes:()=>field("name","변경 제목",row.name,"text","required")+field("email","담당자 이메일",row.email,"email","required")
      +field("due","검토 기한",row.due||selectedDate,"date","required")+selectField("status","상태",["진행 중","완료"],row.status)
      +field("notes","변경 내용과 조치 결과",row.notes,"textarea"),
    notices:()=>field("title","공지 제목",row.title,"text","required maxlength=150")
      +selectField("audience","게시 대상",["전체","사무직","엔지니어"],row.audience||"전체")
      +field("startDate","게시 시작일",row.startDate||today(),"date")+field("endDate","게시 종료일",row.endDate,"date")
      +selectField("status","게시 상태",["게시","임시저장"],row.status||"게시")
      +'<label class="permission"><input type="checkbox" name="pinned" value="1"'+(row.pinned?" checked":"")+'> 중요 공지로 표시</label>'
      +field("body","공지 내용",row.body,"textarea","required maxlength=4000"),
    accounts:()=>field("nameKo","이름 (한국어)",row.nameKo||row.name,"text","maxlength=100"+(row.source==="m365"?" readonly":""))+field("nameEn","Name (English)",row.nameEn||row.name,"text","maxlength=100"+(row.source==="m365"?" readonly":""))+field("email","M365 계정 (UPN)",row.email,"email","required"+(row.source==="m365"?" readonly":""))
      +selectField("role","적용할 역할",Object.entries(roles),row.role||"office")
      +selectField("scheduleGroup","일정 그룹",[["engineer","엔지니어"],["office","사무직"]],row.scheduleGroup||"office")
      +field("weeklyCapacity","주간 가용 시간",row.weeklyCapacity??40,"number",'required min="0" max="168" step="0.01"')
      +selectField("country","근무 국가",viewScope()==="all"?[["","미지정 (월–금 근무)"],...countryCodes.map(c=>[c,countryLabel(c)])]:[[viewScope(),countryLabel(viewScope())]],viewScope()==="all"?(row.country||""):viewScope())
      +(viewScope()==="all"?selectField("viewScope","조회 범위",[["all","전체 국가 (본사)"],...countryCodes.map(c=>[c,countryLabel(c)+"만 조회"])],row.viewScope||"all"):"")
      +'<label class="permission"><input type="checkbox" name="showOnSchedule" value="1"'+(row.showOnSchedule?' checked':'')+'> 일정·부하율 표시</label>',
    people:()=>field("nameKo","이름 (한국어)",row.nameKo||row.name,"text","maxlength=100")+field("nameEn","Name (English)",row.nameEn||row.name,"text","maxlength=100")+field("capacity","주간 가용 시간",row.capacity??40,"number",'required min="0" max="168" step="0.01"')
      +selectField("engineer","엔지니어",["예","아니요"],row.engineer)+selectField("status","일정용 인원 상태",["활성","비활성"],row.status)
      +selectField("accountId","연결할 로그인 계정",[["","연결 없음"],...state.accounts.map(account=>[account.id,accountName(account)+" · "+account.email])],row.id?linkedAccount(row):"")
  };
  const remove = row.id && role==="admin" && collection!=="accounts" ? btn("삭제","remove-row","danger"):"";
  editor.dataset.collection=collection;
  editor.dataset.id=row.id||"";
  editor.innerHTML = '<div class="dialog-head"><h2 id="editor-title">'+formNames[collection]+(row.id?' 수정':' 등록')+'</h2>'+btn("닫기","close-dialog")+'</div>'
    +(row===cardSample?'<p class="access-notice">샘플 명함의 인식 결과입니다. 각 필드를 편집할 수 있습니다.</p>':row.fromCamera?'<p class="access-notice">인식한 연락처입니다. 이름과 번호 등 각 필드를 확인한 뒤 저장하세요.</p>':'')
    +'<form id="edit-form"><div class="form-grid">'+businessCountryField(collection,row)+fields[collection]()+'</div>'
    +(collection==="slots"?'<p class="footnote">하루 예약 시간은 시작일부터 종료일까지 모든 날짜에 적용됩니다.</p>'
      :collection==="absences"?'<p class="footnote">여러 날을 등록하면 기본적으로 평일만 차감합니다. 주말 근태가 포함되면 확인란을 선택하세요.</p>':"")
    +'<div class="form-actions">'+remove+'<button type="submit" class="primary">저장</button></div></form>';
  if(!editable) {
    editor.querySelectorAll("#edit-form input, #edit-form select, #edit-form textarea, #edit-form button").forEach(control=>{control.disabled=true;});
    editor.querySelector("#editor-title").textContent=formNames[collection]+" 조회";
  }
  if(collection==="slots") {
    updateContractFields(editor.querySelector('[name="type"]').value,editable);
    setupLocationPicker();
  }
  if(collection==="slots"||collection==="absences") syncPeriodDates();
  applyLanguage();
  if (!editor.open) editor.showModal();
}
function syncPeriodDates() {
  const start=editor.querySelector('[name="date"]');
  const end=editor.querySelector('[name="endDate"]');
  end.min=start.value;
  if(end.value<start.value) end.value=start.value;
}
function updateContractFields(type,editable=true) {
  const isContract=type==="계약";
  for(const name of ["salesperson","contractCode","projectCode","projectName"]) {
    const input=editor.querySelector('[name="'+name+'"]');
    input.closest("label").classList.toggle("hide",!isContract);
    input.disabled=!isContract||!editable;
    input.required=isContract&&editable&&name==="salesperson";
  }
}
function locationFields(row,editable) {
  const point=coordinates(row.latitude,row.longitude);
  if(!editable) {
    return point?'<div class="site-map-picker">'+h(point.lat+", "+point.lng)+'</div>':"";
  }
  return '<details class="site-map-picker"><summary>'+mapText("지도에서 현장 위치 선택","Choose site on map")
    +(point?" · "+h(point.lat+", "+point.lng):"")+'</summary>'
    +'<div class="site-map"></div><p class="muted site-map-status" role="status"></p>'
    +'<p class="footnote">'+mapText("지도를 클릭해 핀을 찍거나 좌표를 입력하세요.","Click the map to drop a pin or enter coordinates.")+'</p>'
    +'<div class="form-grid">'+field("latitude",mapText("위도","Latitude"),point?.lat,"number",'min="-90" max="90" step="any"')
    +field("longitude",mapText("경도","Longitude"),point?.lng,"number",'min="-180" max="180" step="any"')
    +'</div><div class="controls">'+btn(mapText("현재 위치 사용","Use current location"),"use-site-location")+" "
    +btn(mapText("좌표 미리보기","Preview coordinates"),"preview-site-pin")+" "
    +btn(mapText("위치 지우기","Clear location"),"clear-site-pin")+'</div></details>';
}
function setupLocationPicker() {
  disposePickerMap?.();
  disposePickerMap=undefined;
  const picker=editor.querySelector("details.site-map-picker");
  if(!picker) return;
  const [lat,lng]=picker.querySelectorAll("input");
  const map=picker.querySelector(".site-map");
  const status=picker.querySelector(".site-map-status");
  const setPoint=point=>{
    lat.value=point.lat.toFixed(6);
    lng.value=point.lng.toFixed(6);
  };
  const refresh=()=>{
    disposePickerMap?.();
    const point=coordinates(lat.value,lng.value);
    disposePickerMap=mountMap(map,status,point?[{point}]:[],{onPick:setPoint});
  };
  picker.addEventListener("toggle",()=>{
    if(picker.open) refresh();
    else {disposePickerMap?.();disposePickerMap=undefined;}
  });
  picker.querySelector('[data-action="preview-site-pin"]').addEventListener("click",()=>{
    if(coordinates(lat.value,lng.value)) refresh();
    else toast(mapText("유효한 위도와 경도를 입력하세요.","Enter a valid latitude and longitude."));
  });
  picker.querySelector('[data-action="clear-site-pin"]').addEventListener("click",()=>{
    lat.value="";lng.value="";
    refresh();
  });
  const locate=picker.querySelector('[data-action="use-site-location"]');
  locate.addEventListener("click",()=>{
    if(!navigator.geolocation) {
      status.textContent=mapText("이 브라우저에서는 현재 위치를 받을 수 없습니다. 위도와 경도를 직접 입력하세요.",
        "Enter latitude and longitude manually if this browser cannot provide your current location.");
      return;
    }
    locate.disabled=true;
    status.textContent=mapText("현재 위치 확인 중…","Getting your location…");
    const current=()=>picker.isConnected&&editor.open;
    navigator.geolocation.getCurrentPosition(({coords})=>{
      if(!current()) return;
      locate.disabled=false;
      const point=coordinates(coords.latitude,coords.longitude);
      if(!point) return;
      setPoint(point);
      if(picker.open) refresh();
      status.textContent=mapText("기기 위치를 입력했습니다. 정확도 약 "+Math.round(coords.accuracy)+"m. 좌표를 확인하고 일정을 저장하세요.",
        "Location filled in. Approximate accuracy: "+Math.round(coords.accuracy)+" m. Review the coordinates and save the schedule.");
    },()=>{
      if(!current()) return;
      locate.disabled=false;
      status.textContent=mapText("현재 위치를 받지 못했습니다. 위치 권한을 확인하거나 위도와 경도를 직접 입력하세요.",
        "Current location is unavailable. Check location permission or enter latitude and longitude manually.");
    },{enableHighAccuracy:true,maximumAge:0,timeout:15000});
  });
}
function stopCamera() {
  cameraStream?.getTracks().forEach(track=>track.stop());
  cameraStream=undefined;
}
function closeCamera() {
  cameraRequest++;
  stopCamera();
}
function openCamera() {
  if(!canWrite("contacts")){toast(ui("입력 권한이 없습니다.","No write permission."));return;}
  closeCamera();
  editor.innerHTML='<div class="dialog-head"><h2 id="editor-title">카메라로 명함 읽기</h2>'+btn("닫기","close-dialog")+'</div>'
    +'<video class="camera-view hide" id="card-video" autoplay muted playsinline aria-label="카메라 화면"></video>'
    +'<p id="camera-status" class="camera-status" role="status">명함을 프레임 안에 수평으로 놓고 촬영하세요.</p>'
    +'<div class="controls">'+btn("카메라 켜기","camera-start")+btn("촬영 및 인식","camera-capture","primary")+'</div>'
    +'<label class="camera-file">카메라가 연결되지 않으면 명함 사진을 선택하세요<input id="card-photo" type="file" accept="image/*" capture="environment"></label>';
  applyLanguage();
  editor.querySelector('[data-action="camera-capture"]').disabled=true;
  applyLanguage();editor.showModal();
}
async function startCamera() {
  closeCamera();
  const request=cameraRequest;
  const status=editor.querySelector("#camera-status");
  const video=editor.querySelector("#card-video");
  const start=editor.querySelector('[data-action="camera-start"]');
  const capture=editor.querySelector('[data-action="camera-capture"]');
  if(!navigator.mediaDevices?.getUserMedia) {status.textContent="이 브라우저에서는 카메라를 열 수 없습니다. 명함 사진을 선택해 주세요.";return;}
  start.disabled=true;
  capture.disabled=true;
  status.textContent="카메라 사용 권한을 확인하고 있습니다.";
  try {
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920}},audio:false});
    if(request!==cameraRequest||!editor.open) {stream.getTracks().forEach(track=>track.stop());return;}
    cameraStream=stream;
    video.srcObject=stream;
    video.classList.remove("hide");
    await video.play();
    if(request!==cameraRequest) return;
    capture.disabled=false;
    status.textContent="명함의 네 모서리가 화면 안에 있을 때 촬영하세요.";
  } catch {
    if(request!==cameraRequest) return;
    stopCamera();
    video.classList.add("hide");
    status.textContent="카메라 권한이나 연결을 확인하거나 명함 사진을 선택해 주세요.";
  } finally {
    if(request===cameraRequest) start.disabled=false;
  }
}
function loadOcr() {
  if(globalThis.Tesseract) return Promise.resolve(globalThis.Tesseract);
  if(!ocrScript) ocrScript=new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src="https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js";
    script.onload=()=>globalThis.Tesseract?resolve(globalThis.Tesseract):reject(new Error("OCR library unavailable"));
    script.onerror=()=>reject(new Error("OCR library could not be downloaded"));
    document.head.appendChild(script);
  }).catch(error=>{ocrScript=undefined;throw error;});
  return ocrScript;
}
function cardFromText(source) {
  const notes=source.normalize("NFKC").replace(/\u2013|\u2014/g,"-").trim();
  const labelled=label=>notes.match(new RegExp("^\\s*(?:"+label+")\\s*[:：]\\s*([^\\n]+)","im"))?.[1]?.trim()||"";
  const findNumber=label=>notes.match(new RegExp("(?:^|[ \\t])(?:"+label+")\\.?[ :\\t]*(\\+?\\d[\\d .()\\-]{6,20}\\d)","im"))?.[1]?.trim()||"";
  const email=notes.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0]||"";
  const website=(notes.match(/(?:https?:\/\/|www\.)[a-z0-9][^\s<>@]*/i)?.[0]
    ||notes.match(/^\s*[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(?:\/[^\s<>@]*)?$/im)?.[0]||"").trim().replace(/[.,;]+$/,"");
  const mobile=notes.match(/(?:\+82[ -]?10|01[016789])[ .-]?\d{3,4}[ .-]?\d{4}/)?.[0]||"";
  const fax=findNumber("FAX|팩스|F");
  const phone=findNumber("TEL|전화|대표|PHONE|T")||notes.match(/(?:\+82[ -]?(?:2|[3-6]\d)|0(?:2|[3-6]\d))[ .-]?\d{3,4}[ .-]?\d{4}/)?.[0]||"";
  const compact=value=>value.replace(/\D/g,"");
  return {fromCamera:true,name:labelled("이름|성명|name"),company:labelled("회사|회사명|company"),department:labelled("부서|department"),
    job:labelled("직함|직책|title"),address:labelled("주소|address"),email,website,mobile,fax,phone:compact(phone)===compact(mobile)||compact(phone)===compact(fax)?"":phone,notes:notes.slice(0,10000)};
}
async function recognizeCard(image) {
  closeCamera();
  const request=cameraRequest;
  const status=editor.querySelector("#camera-status");
  const video=editor.querySelector("#card-video");
  const controls=[editor.querySelector('[data-action="camera-start"]'),editor.querySelector('[data-action="camera-capture"]'),editor.querySelector("#card-photo")];
  controls.forEach(control=>control.disabled=true);
  video.classList.add("hide");
  status.textContent="한글·영문 인식 모델을 불러오고 있습니다.";
  let worker;
  try {
    const engine=await loadOcr();
    if(request!==cameraRequest) return;
    worker=await engine.createWorker(["kor","eng"],1,{logger:message=>{
      if(request===cameraRequest&&message.status==="recognizing text") status.textContent="명함 인식 중 "+Math.round(message.progress*100)+"%";
    }});
    if(request!==cameraRequest) return;
    const result=await worker.recognize(image);
    if(request!==cameraRequest||!editor.open) return;
    if(!result.data.text.trim()) {status.textContent="읽을 수 있는 글자가 없습니다. 밝은 곳에서 다시 촬영해 주세요.";return;}
    openForm("contacts",cardFromText(result.data.text));
  } catch {
    if(request===cameraRequest) status.textContent="명함을 읽지 못했습니다. 인터넷 연결과 이미지 형식을 확인한 뒤 다시 시도해 주세요.";
  } finally {
    if(worker) await worker.terminate().catch(()=>{});
    if(request===cameraRequest&&status.isConnected) {
      controls[0].disabled=false;
      controls[2].disabled=false;
      controls[2].value="";
    }
  }
}
function captureCard() {
  const video=editor.querySelector("#card-video");
  if(!cameraStream||!video.videoWidth||!video.videoHeight) return;
  const canvas=document.createElement("canvas");
  canvas.width=video.videoWidth;
  canvas.height=video.videoHeight;
  canvas.getContext("2d").drawImage(video,0,0);
  recognizeCard(canvas);
}
function weeklyReport(start) {
  const end=addDays(start,7);
  const dashboard=weeklyDashboard(start);
  const names=new Map(dashboard.byPerson.map(person=>[person.id,personName(person)]));
  const occurrences=slotsInRange(start,end).filter(slot=>names.has(slot.person));
  const records=new Map();
  for(const slot of occurrences) {
    const existing=records.get(slot.id);
    if(existing) existing.hoursInWeek+=slot.hours;
    else records.set(slot.id,{...slot,hoursInWeek:slot.hours});
  }
  const scheduleRows=[...records.values()].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const duration=slot=>slot.startDate===slot.endDate?slot.startDate:slot.startDate+" ~ "+slot.endDate;
  return {
    subject:(language==="en"?"[Weekly Visit Report] ":"[주간 방문 리포트] ")+start+" ~ "+addDays(start,6),
    start,dashboard,highlightedDate:selectedDate,
    summary:language==="en"?dashboard.byPerson.length+" staff · "+scheduleRows.length+" schedules · "+formatHours(dashboard.hours)+"h assigned":dashboard.byPerson.length+"명 · 일정 "+scheduleRows.length+"건 · 주간 배정 "+formatHours(dashboard.hours)+"시간",
    groups:[
      {title:language==="en"?"Staff availability and utilization (8 hours/day)":"직원별 가용 시간과 부하율 (1일 = "+workdayHours+"시간)",headers:language==="en"?["Staff","Base capacity","Attendance deduction","Available capacity","Assigned","Utilization"]:["직원","기준 시간","근태 차감","가용 시간/일","배정 시간","부하율"],rows:dashboard.byPerson.map(person=>[
        personName(person),formatHours(person.capacity)+"h",formatHours(person.deducted)+"h",formatCapacity(person.available),formatHours(person.hours)+"h",
        person.available>0?Math.round(person.hours/person.available*100)+"%":person.hours>0?(language==="en"?"0h available":"가용 0h"):"—"
      ])},
      {title:language==="en"?"Schedule details":"일정 상세",headers:language==="en"?["Period","Start","Staff","Type","Schedule","Site","Hours/day","Assigned this week","Contract code","Project name","Sales representative"]:["일정 기간","시작","직원","유형","일정","현장","하루 시간","이번 주 배정","계약 코드","프로젝트 이름","영업 담당"],rows:scheduleRows.map(slot=>[
        duration(slot),slot.time,names.get(slot.person),slot.type,slot.name,slot.site,formatHours(slot.hours)+"h",
        formatHours(slot.hoursInWeek)+"h",slot.type==="계약"?slot.contractCode:"",slot.type==="계약"?slot.projectName:"",slot.type==="계약"?slot.salesperson:""
      ])}
    ]
  };
}
function reportTables(report,forMail=false) {
  const mailCell='border:1px solid #dbe5df;padding:7px 8px;text-align:left;';
  return report.groups.map(group=>{
    if(!forMail) return '<h3>'+h(group.title)+'</h3>'+table(group.headers,group.rows.map(row=>'<tr>'+row.map(value=>'<td>'+h(value||"—")+'</td>').join("")+'</tr>').join(""));
    return '<h2 style="font-size:17px">'+h(group.title)+'</h2><table style="border-collapse:collapse;font:13px sans-serif"><thead><tr>'
      +group.headers.map(header=>'<th scope="col" style="'+mailCell+'background:#edf5f0">'+h(header)+'</th>').join("")
      +'</tr></thead><tbody>'+(group.rows.length?group.rows.map(row=>'<tr>'+row.map(value=>'<td style="'+mailCell+'">'+h(value||"—")+'</td>').join("")+'</tr>').join("")
      :'<tr><td colspan="'+group.headers.length+'" style="'+mailCell+'">일정 없음</td></tr>')+'</tbody></table>';
  }).join("");
}
function drawDashboard(report) {
  const {dates,byPerson,hours,net,over}=report.dashboard;
  const weekdays=language==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["일","월","화","수","목","금","토"];
  const width=1512,edge=22,personWidth=178,dayWidth=162;
  const loadX=edge+personWidth+7*dayWidth;
  const loadWidth=width-edge-loadX;
  const headerY=166,bodyY=211;
  const groupHeaderHeight=27;
  const paletteStyles=getComputedStyle(document.querySelector(".workspace"));
  const groupColor=(group,tone)=>paletteStyles.getPropertyValue("--"+group+"-"+tone).trim();
  const rows=byPerson.map((person,index)=>{
    const group=person.engineer==="예"?"engineer":"office";
    const startsGroup=index===0||(person.engineer==="예")!==(byPerson[index-1].engineer==="예");
    const cells=dates.map(date=>({slots:person.slots.filter(slot=>slot.date===date).sort((a,b)=>a.time.localeCompare(b.time)),absence:person.absences.find(row=>absenceApplies(row,date))}));
    return {person,group,startsGroup,cells,height:Math.max(65,...cells.map(cell=>cell.slots.length*23+(cell.absence?23:0)+20))};
  });
  const height=bodyY+rows.reduce((sum,row)=>sum+row.height+(row.startsGroup?groupHeaderHeight:0),0)+(rows.length?0:52)+57;
  const canvas=document.createElement("canvas");
  canvas.width=width;canvas.height=height;
  const context=canvas.getContext("2d");
  const rect=(x,y,w,height,color)=>{context.fillStyle=color;context.fillRect(x,y,w,height);};
  function put(text,x,y,max,options={}) {
    const {size=14,color="#192c2a",bold=false}=options;
    context.font=(bold?"700 ":"400 ")+size+'px "Pretendard Variable","Apple SD Gothic Neo",system-ui,sans-serif';
    context.fillStyle=color;
    let value=String(text??"");
    if(language==="en") for(const [ko,en] of [...enText].sort((a,b)=>b[0].length-a[0].length)) value=value.split(ko).join(en);
    if(context.measureText(value).width>max) {
      const glyphs=Array.from(value);
      while(glyphs.length&&context.measureText(glyphs.join("")+"…").width>max) glyphs.pop();
      value=glyphs.join("")+"…";
    }
    context.fillText(value,x,y);
  }
  const palette={"계약":["#fbf0de","#a66e26"],"AS":["#fbecef","#a54f52"],"출장":["#e4f0fb","#3f74a7"],"교육":["#edf0fc","#667baf"],"내부 업무":["#f3edf7","#7d6293"]};
  rect(0,0,width,height,"#f4f7f5");
  put("엔지니어 주간 대시보드",edge,45,700,{size:26,bold:true});
  put(report.start+" ~ "+dates.at(-1),edge,67,700,{size:14,color:"#586a66"});
  const groupLoad=isEngineer=>{const group=byPerson.filter(person=>(person.engineer==="예")===isEngineer);const cap=group.reduce((sum,person)=>sum+person.available,0),assigned=group.reduce((sum,person)=>sum+person.hours,0);return {cap,assigned,rate:cap?Math.round(assigned/cap*100):0};};
  const eng=groupLoad(true),office=groupLoad(false),engineerTotal=state.people.filter(person=>person.engineer==="예"&&schedulingEnabled(person)).length,engineerAvailable=state.people.filter(person=>person.engineer==="예"&&availability(person)).length;
  const metrics=[["가용 엔지니어",engineerAvailable+" / "+engineerTotal],["엔지니어 부하율",eng.rate+"%"],["사무직 부하율",office.rate+"%"],["주간 가용 시간",formatCapacity(net)],["가용 시간 초과",over+"명"]];
  const metricWidth=(width-edge*2-40)/5;
  metrics.forEach(([label,value],index)=>{
    const x=edge+index*(metricWidth+10);
    rect(x,82,metricWidth,65,index<3?groupColor(index===2?"office":"engineer","shade"):"#fff");
    put(label,x+12,105,metricWidth-24,{color:"#586a66"});
    put(value,x+12,133,metricWidth-24,{size:21,bold:true,color:index===3&&over?"#a44326":"#192c2a"});
  });
  rect(edge,headerY,width-edge*2,45,"#eaf1ed");
  put(language==="en"?"Staff":"직원",edge+12,194,personWidth-24,{bold:true});
  dates.forEach((date,index)=>{
    const x=edge+personWidth+index*dayWidth;
    if(date===report.highlightedDate) rect(x,headerY,dayWidth,45,"#dcefe5");
    put(weekdays[index]+"  "+shortDay(date),x+12,194,dayWidth-24,{bold:true});
  });
  put("부하율 · 가용 시간/일",loadX+12,194,loadWidth-24,{bold:true});
  let y=bodyY;
  for(const {person,group,startsGroup,cells,height:rowHeight} of rows) {
    if(startsGroup) {
      rect(edge,y,width-edge*2,groupHeaderHeight,groupColor(group,"heading"));
      const groupLabel=group==="engineer"?(language==="en"?"Engineers":"엔지니어"):(language==="en"?"Office staff":"사무직");
      put(groupLabel,edge+12,y+18,personWidth-24,{bold:true});
      y+=groupHeaderHeight;
    }
    rect(edge,y,width-edge*2,rowHeight,groupColor(group,"shade"));
    put(personName(person),edge+12,y+26,personWidth-24,{size:16,bold:true});
    put("기준 "+formatHours(person.capacity)+"h",edge+12,y+48,personWidth-24,{color:"#586a66"});
    cells.forEach(({slots,absence},index)=>{
      const x=edge+personWidth+index*dayWidth;
      if(dates[index]===report.highlightedDate) rect(x,y,dayWidth,rowHeight,groupColor(group,"heading"));
      rect(x,y,1,rowHeight,"#e1e9e4");
      let top=y+7;
      if(absence) {
        rect(x+5,top,dayWidth-10,20,"#f4edf9");
        put((canOpen("attendance")?absence.type:"가용 시간 조정")+" −"+formatHours(absence.hours)+"h",x+10,top+14,dayWidth-20,{size:12,color:"#5c3d76"});
        top+=23;
      }
      for(const slot of slots) {
        const [fill,stroke]=palette[slot.type]||["#e4f3ed","#368274"];
        rect(x+5,top,dayWidth-10,20,fill);rect(x+5,top,3,20,stroke);
        put(slot.time+" "+slot.name,x+12,top+14,dayWidth-22,{size:12});
        top+=23;
      }
    });
    rect(loadX,y,1,rowHeight,"#e1e9e4");
    const percent=person.available>0?Math.round(person.hours/person.available*100)+"%":person.hours>0?"가용 0h":"—";
    put(percent,loadX+10,y+25,loadWidth-20,{size:15,bold:true,color:person.hours>person.available?"#a44326":"#236154"});
    put(formatCapacity(person.available),loadX+10,y+45,loadWidth-20,{size:12});
    put("배정 "+formatHours(person.hours)+"h",loadX+10,y+59,loadWidth-20,{size:11,color:"#586a66"});
    rect(edge,y+rowHeight-1,width-edge*2,1,"#dfe8e2");
    y+=rowHeight;
  }
  if(!rows.length) {put("표시할 엔지니어가 없습니다.",edge+12,y+28,width-edge*2-24);y+=52;}
  put("주간 가용 시간 = 기준 시간 − 근태 차감  ·  부하율 = 배정 시간 ÷ 주간 가용 시간  ·  1일 = "+workdayHours+"시간",edge,y+33,width-edge*2,{size:13,color:"#586a66"});
  return canvas;
}
function utf8Base64(text) {
  const bytes=new TextEncoder().encode(text);
  let binary="";
  for(let offset=0;offset<bytes.length;offset+=8192) binary+=String.fromCharCode(...bytes.subarray(offset,offset+8192));
  return btoa(binary);
}
function encodedSubject(subject) {
  const result=[];
  let group="";
  for(const character of subject) {
    if(new TextEncoder().encode(group+character).length>36) {result.push("=?UTF-8?B?"+utf8Base64(group)+"?=");group="";}
    group+=character;
  }
  if(group) result.push("=?UTF-8?B?"+utf8Base64(group)+"?=");
  return result.join("\r\n ");
}
function buildReportEmail(report,recipient,imageBase64) {
  if(!/^[A-Za-z0-9.!#$%&'*+/=?^_{}|~+-]+@[A-Za-z0-9.-]+$/.test(recipient)) throw new Error("Invalid recipient");
  const boundary="EngineerDashboardRelated_"+report.start;
  const imageId="weekly-dashboard-"+report.start+"@engineer-preview";
  const pngName="weekly-dashboard-"+report.start+".png";
  const wrap=value=>value.match(/.{1,76}/g)?.join("\r\n")||"";
  const body='<!doctype html><html lang="ko"><meta charset="utf-8"><body style="font:14px sans-serif;color:#192c2a"><h1 style="font-size:22px">'+h(report.subject)+'</h1><p>'+h(report.summary)+'</p>'
    +reportTables(report,true)+'<h2 style="font-size:17px">주간 대시보드</h2><img width="960" style="max-width:100%;height:auto" alt="엔지니어별 주간 일정과 부하율 대시보드" src="cid:'+imageId+'"></body></html>';
  return ["X-Unsent: 1","To: "+recipient,"Date: "+new Date().toUTCString(),"Subject: "+encodedSubject(report.subject),"MIME-Version: 1.0",'Content-Type: multipart/related; type="text/html"; boundary="'+boundary+'"',"",
    "--"+boundary,'Content-Type: text/html; charset="UTF-8"',"Content-Transfer-Encoding: base64","",wrap(utf8Base64(body)),"",
    "--"+boundary,'Content-Type: image/png; name="'+pngName+'"',"Content-Transfer-Encoding: base64","Content-ID: <"+imageId+">",'Content-Disposition: inline; filename="'+pngName+'"',"",wrap(imageBase64),"","--"+boundary+"--",""].join("\r\n");
}
function downloadFile(file,name) {
  const url=URL.createObjectURL(file);
  const anchor=document.createElement("a");
  anchor.href=url;anchor.download=name;anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function openWeeklyReport() {
  const report=weeklyReport(weekStart(selectedDate));
  editor.classList.add("report-dialog");
  editor.innerHTML='<div class="dialog-head"><h2 id="editor-title">관리자용 주간 방문 리포트</h2>'+btn("닫기","close-dialog")+'</div>'
    +'<form id="report-form" class="report-export" data-start="'+report.start+'">'+field("reportEmail","관리자 이메일","","email","required")+'<p>'+h(report.subject+" · "+report.summary)+'</p><div class="report-tables">'+reportTables(report)+'</div>'
    +'<p class="footnote">메일 초안에 표와 PNG 이미지를 넣습니다. 메일 앱에서 초안을 열어 전송하세요. 편집이 되지 않으면 PNG를 내려받아 새 메일에 첨부할 수 있습니다.</p>'
    +'<div class="form-actions">'+btn("대시보드 PNG","download-dashboard")+'<button class="primary" type="submit">이미지 포함 메일 초안</button></div></form>';
  applyLanguage();editor.showModal();
}
function openReminder() {
  const limit = addDays(weekStart(today()),7);
  const count = state.changes.filter(change=>change.status==="진행 중"&&change.due<limit).length;
  editor.innerHTML = '<div class="dialog-head"><h2 id="editor-title">주간 알림 메일 미리보기</h2>'+btn("닫기","close-dialog")+'</div>'
    +'<p class="dialog-copy">발송 일정  매주 월요일 오전 9시 (한국 시간)\n받는 사람  사무직 업무 담당자\n제목  [주간 변화관리] 미완료 항목을 검토해 주세요\n\n검토 기한이 지났거나 이번 주에 도래하는 미완료 항목은 '+count+'건입니다.</p>'
    +'<p class="footnote">미리보기에서는 실제 메일이 발송되지 않습니다.</p>';
  applyLanguage();editor.showModal();
}
const mapText=(ko,en)=>language==="en"?en:ko;
// Natural Earth 1:110m public-domain outlines, simplified for the local preview.
const localMapOutlines={
  COD: [
    [[29.34,-4.5],[29.52,-5.42],[29.42,-5.94],[29.62,-6.52],[30.2,-7.08],[30.74,-8.34],[30.74,-8.34],[30.35,-8.24],[29,-8.41],[28.73,-8.53],[28.45,-9.16],[28.67,-9.61],[28.5,-10.79],[28.37,-11.79],[28.64,-11.97],[29.34,-12.36],[29.62,-12.18],[29.7,-13.26],[28.93,-13.25],[28.52,-12.7],[28.16,-12.27],[27.39,-12.13],[27.16,-11.61],[26.55,-11.92],[25.75,-11.78],[25.42,-11.33],[24.78,-11.24],[24.31,-11.26],[24.26,-10.95],[23.91,-10.93],[23.46,-10.87],[22.84,-11.02],[22.4,-10.99],[22.16,-11.08],[22.21,-9.89],[21.88,-9.52],[21.8,-8.91],[21.95,-8.31],[21.75,-7.92],[21.73,-7.29],[20.51,-7.3],[20.6,-6.94],[20.09,-6.94],[20.04,-7.12],[19.42,-7.16],[19.17,-7.74],[19.02,-7.99],[18.46,-7.85],[18.13,-7.99],[17.47,-8.07],[17.09,-7.55],[16.86,-7.22],[16.57,-6.62],[16.33,-5.88],[13.38,-5.86],[13.02,-5.98],[12.74,-5.97],[12.32,-6.1],[12.18,-5.79],[12.44,-5.68],[12.47,-5.25],[12.63,-4.99],[13,-4.78],[13.26,-4.88],[13.6,-4.5],[14.14,-4.51],[14.21,-4.79],[14.58,-4.97],[15.17,-4.34],[15.75,-3.86],[16.01,-3.54],[15.97,-2.71],[16.41,-1.74],[16.87,-1.23],[17.52,-0.74],[17.64,-0.42],[17.66,-0.06],[17.83,0.29],[17.77,0.86],[17.9,1.74],[18.09,2.37],[18.39,2.9],[18.45,3.5],[18.54,4.2],[18.93,4.71],[19.47,5.03],[20.29,4.69],[20.93,4.32],[21.66,4.22],[22.41,4.03],[22.7,4.63],[22.84,4.71],[23.3,4.61],[24.41,5.11],[24.81,4.9],[25.13,4.93],[25.28,5.17],[25.65,5.26],[26.4,5.15],[27.04,5.13],[27.37,5.23],[27.98,4.41],[28.43,4.29],[28.7,4.46],[29.16,4.39],[29.72,4.6],[29.95,4.17],[30.83,3.51],[30.83,3.51],[30.77,2.34],[31.17,2.2],[30.85,1.85],[30.47,1.58],[30.09,1.06],[29.88,0.6],[29.82,-0.21],[29.59,-0.59],[29.58,-1.34],[29.29,-1.62],[29.25,-2.22],[29.12,-2.29],[29.02,-2.84],[29.28,-3.29],[29.34,-4.5]],
  ],
  COG: [
    [[18.45,3.5],[18.39,2.9],[18.09,2.37],[17.9,1.74],[17.77,0.86],[17.83,0.29],[17.66,-0.06],[17.64,-0.42],[17.52,-0.74],[16.87,-1.23],[16.41,-1.74],[15.97,-2.71],[16.01,-3.54],[15.75,-3.86],[15.17,-4.34],[14.58,-4.97],[14.21,-4.79],[14.14,-4.51],[13.6,-4.5],[13.26,-4.88],[13,-4.78],[12.62,-4.44],[12.32,-4.61],[11.91,-5.04],[11.09,-3.98],[11.86,-3.43],[11.48,-2.77],[11.82,-2.51],[12.5,-2.39],[12.58,-1.95],[13.11,-2.43],[13.99,-2.47],[14.3,-2],[14.43,-1.33],[14.32,-0.55],[13.84,0.04],[14.28,1.2],[14.03,1.4],[13.28,1.31],[13,1.83],[13.08,2.27],[14.34,2.23],[15.15,1.96],[15.94,1.73],[16.01,2.27],[16.54,3.2],[17.13,3.73],[17.81,3.56],[18.45,3.5]],
  ],
  TZA: [
    [[33.9,-0.95],[34.07,-1.06],[37.7,-3.1],[37.77,-3.68],[39.2,-4.68],[38.74,-5.91],[38.8,-6.48],[39.44,-6.84],[39.47,-7.1],[39.19,-7.7],[39.25,-8.01],[39.19,-8.49],[39.54,-9.11],[39.95,-10.1],[40.32,-10.32],[40.32,-10.32],[39.52,-10.9],[38.43,-11.29],[37.83,-11.27],[37.47,-11.57],[36.78,-11.59],[36.51,-11.72],[35.31,-11.44],[34.56,-11.52],[34.28,-10.16],[33.94,-9.69],[33.74,-9.42],[32.76,-9.23],[32.19,-8.93],[31.56,-8.76],[31.16,-8.59],[30.74,-8.34],[30.74,-8.34],[30.2,-7.08],[29.62,-6.52],[29.42,-5.94],[29.52,-5.42],[29.34,-4.5],[29.75,-4.45],[30.12,-4.09],[30.51,-3.57],[30.75,-3.36],[30.74,-3.03],[30.53,-2.81],[30.47,-2.41],[30.47,-2.41],[30.76,-2.29],[30.82,-1.7],[30.42,-1.13],[30.77,-1.01],[31.87,-1.03],[33.9,-0.95]],
  ],
  RWA: [
    [[30.42,-1.13],[30.82,-1.7],[30.76,-2.29],[30.47,-2.41],[30.47,-2.41],[29.94,-2.35],[29.63,-2.92],[29.02,-2.84],[29.12,-2.29],[29.25,-2.22],[29.29,-1.62],[29.58,-1.34],[29.82,-1.44],[30.42,-1.13]],
  ],
  BEN: [
    [[2.69,6.26],[1.87,6.14],[1.62,6.83],[1.66,9.13],[1.46,9.33],[1.43,9.83],[1.08,10.18],[0.77,10.47],[0.9,11],[1.24,11.11],[1.45,11.55],[1.94,11.64],[2.15,11.94],[2.49,12.23],[2.85,12.24],[3.61,11.66],[3.57,11.33],[3.8,10.73],[3.6,10.33],[3.71,10.06],[3.22,9.44],[2.91,9.14],[2.72,8.51],[2.75,7.87],[2.69,6.26]],
  ],
  TGO: [
    [[0.9,11],[0.77,10.47],[1.08,10.18],[1.43,9.83],[1.46,9.33],[1.66,9.13],[1.62,6.83],[1.87,6.14],[1.06,5.93],[0.84,6.28],[0.57,6.91],[0.49,7.41],[0.71,8.31],[0.46,8.68],[0.37,9.47],[0.37,10.19],[-0.05,10.71],[0.02,11.02],[0.9,11]],
  ],
  BFA: [
    [[-5.4,10.37],[-5.47,10.95],[-5.2,11.38],[-5.22,11.71],[-4.43,12.54],[-4.28,13.23],[-4.01,13.47],[-3.52,13.34],[-3.1,13.54],[-2.97,13.8],[-2.19,14.25],[-2,14.56],[-1.07,14.97],[-0.52,15.12],[-0.27,14.92],[0.37,14.93],[0.3,14.44],[0.43,13.99],[0.99,13.34],[1.02,12.85],[2.18,12.63],[2.15,11.94],[1.94,11.64],[1.45,11.55],[1.24,11.11],[0.9,11],[0.02,11.02],[-0.44,11.1],[-0.76,10.94],[-1.2,11.01],[-2.94,10.96],[-2.96,10.4],[-2.83,9.64],[-3.51,9.9],[-3.98,9.86],[-4.33,9.61],[-4.78,9.82],[-4.95,10.15],[-5.4,10.37]],
  ],
  CIV: [
    [[-8.03,10.21],[-7.9,10.3],[-7.62,10.15],[-6.85,10.14],[-6.67,10.43],[-6.49,10.41],[-6.21,10.52],[-6.05,10.1],[-5.82,10.22],[-5.4,10.37],[-4.95,10.15],[-4.78,9.82],[-4.33,9.61],[-3.98,9.86],[-3.51,9.9],[-2.83,9.64],[-2.56,8.22],[-2.98,7.38],[-3.24,6.25],[-2.81,5.39],[-2.86,4.99],[-3.31,4.98],[-4.01,5.18],[-4.65,5.17],[-5.83,4.99],[-6.53,4.71],[-7.52,4.34],[-7.71,4.36],[-7.64,5.19],[-7.54,5.31],[-7.57,5.71],[-7.99,6.13],[-8.31,6.19],[-8.6,6.47],[-8.39,6.91],[-8.49,7.4],[-8.44,7.69],[-8.28,7.69],[-8.22,8.12],[-8.3,8.32],[-8.2,8.46],[-7.83,8.58],[-8.08,9.38],[-8.31,9.79],[-8.23,10.13],[-8.03,10.21]],
  ],
  ERI: [
    [[36.43,14.42],[36.32,14.82],[36.75,16.29],[36.85,16.96],[37.17,17.26],[37.9,17.43],[38.41,18],[38.99,16.84],[39.27,15.92],[39.81,15.44],[41.18,14.49],[41.73,13.92],[42.28,13.34],[42.59,13],[43.08,12.7],[42.78,12.46],[42.35,12.54],[42.01,12.87],[41.6,13.45],[41.16,13.77],[40.9,14.12],[40.03,14.52],[39.34,14.53],[39.1,14.74],[38.51,14.51],[37.91,14.96],[37.59,14.21],[36.43,14.42]],
  ],
  SOM: [
    [[41.59,-1.68],[40.99,-0.86],[40.98,2.78],[41.86,3.92],[42.13,4.23],[42.77,4.25],[43.66,4.96],[44.96,5],[47.79,8],[48.49,8.84],[48.94,9.45],[48.94,9.97],[48.94,10.98],[48.94,11.39],[48.95,11.41],[48.95,11.41],[49.27,11.43],[49.73,11.58],[50.26,11.68],[50.73,12.02],[51.11,12.02],[51.13,11.75],[51.04,11.17],[51.05,10.64],[50.83,10.28],[50.55,9.2],[50.07,8.08],[49.45,6.8],[48.59,5.34],[47.74,4.22],[46.56,2.86],[45.56,2.05],[44.07,1.05],[43.14,0.29],[42.04,-0.92],[41.81,-1.45],[41.59,-1.68]],
  ],
  DJI: [
    [[42.35,12.54],[42.78,12.46],[43.08,12.7],[43.32,12.39],[43.29,11.97],[42.72,11.74],[43.15,11.46],[42.78,10.93],[42.55,11.11],[42.31,11.03],[41.76,11.05],[41.74,11.36],[41.66,11.63],[42,12.1],[42.35,12.54]],
  ],
  KEN: [
    [[39.2,-4.68],[37.77,-3.68],[37.7,-3.1],[34.07,-1.06],[33.9,-0.95],[33.89,0.11],[34.18,0.52],[34.67,1.18],[35.04,1.91],[34.6,3.05],[34.48,3.56],[34.01,4.25],[34.62,4.85],[35.3,5.51],[35.82,5.34],[35.82,4.78],[36.16,4.45],[36.86,4.45],[38.12,3.6],[38.44,3.59],[38.67,3.62],[38.89,3.5],[39.56,3.42],[39.85,3.84],[40.77,4.26],[41.17,3.92],[41.86,3.92],[40.98,2.78],[40.99,-0.86],[41.59,-1.68],[40.88,-2.08],[40.64,-2.5],[40.26,-2.57],[40.12,-3.28],[39.8,-3.68],[39.6,-4.35],[39.2,-4.68]],
  ],
  AUT: [
    [[16.98,48.12],[16.9,47.71],[16.34,47.71],[16.53,47.5],[16.2,46.85],[16.01,46.68],[15.14,46.66],[14.63,46.43],[13.81,46.51],[12.38,46.77],[12.15,47.12],[11.16,46.94],[11.05,46.75],[10.44,46.89],[9.93,46.92],[9.48,47.1],[9.63,47.35],[9.59,47.53],[9.9,47.58],[10.4,47.3],[10.54,47.57],[11.43,47.52],[12.14,47.7],[12.62,47.67],[12.93,47.47],[13.03,47.64],[12.88,48.29],[13.24,48.42],[13.6,48.88],[14.34,48.56],[14.9,48.96],[15.25,49.04],[16.03,48.73],[16.5,48.79],[16.96,48.6],[16.88,48.47],[16.98,48.12]],
  ],
  DEU: [
    [[14.12,53.76],[14.35,53.25],[14.07,52.98],[14.44,52.62],[14.69,52.09],[14.61,51.75],[15.02,51.11],[14.57,51],[14.31,51.12],[14.06,50.93],[13.34,50.73],[12.97,50.48],[12.24,50.27],[12.42,49.97],[12.52,49.55],[13.03,49.31],[13.6,48.88],[13.24,48.42],[12.88,48.29],[13.03,47.64],[12.93,47.47],[12.62,47.67],[12.14,47.7],[11.43,47.52],[10.54,47.57],[10.4,47.3],[9.9,47.58],[9.59,47.53],[8.52,47.83],[8.32,47.61],[7.47,47.62],[7.59,48.33],[8.1,49.02],[6.66,49.2],[6.19,49.46],[6.24,49.9],[6.04,50.13],[6.16,50.8],[5.99,51.85],[6.59,51.85],[6.84,52.23],[7.09,53.14],[6.91,53.48],[7.1,53.69],[7.94,53.75],[8.12,53.53],[8.8,54.02],[8.57,54.4],[8.53,54.96],[9.28,54.83],[9.92,54.98],[9.94,54.6],[10.95,54.36],[10.94,54.01],[11.96,54.2],[12.52,54.47],[13.65,54.08],[14.12,53.76]],
  ],
  ROU: [
    [[28.23,45.49],[28.68,45.3],[29.15,45.46],[29.6,45.29],[29.63,45.04],[29.14,44.82],[28.84,44.91],[28.56,43.71],[27.97,43.81],[27.24,44.18],[26.07,43.94],[25.57,43.69],[24.1,43.74],[23.33,43.9],[22.94,43.82],[22.66,44.23],[22.47,44.41],[22.71,44.58],[22.46,44.7],[22.15,44.48],[21.56,44.77],[21.48,45.18],[20.87,45.42],[20.76,45.73],[20.22,46.13],[21.02,46.32],[21.63,46.99],[22.1,47.67],[22.71,47.88],[23.14,48.1],[23.76,47.99],[24.4,47.98],[24.87,47.74],[25.21,47.89],[25.95,47.99],[26.2,48.22],[26.62,48.22],[26.92,48.12],[27.23,47.83],[27.55,47.41],[28.13,46.81],[28.16,46.37],[28.05,45.94],[28.23,45.49]],
  ],
  UKR: [
    [[31.79,52.1],[32.16,52.06],[32.41,52.29],[32.72,52.24],[33.75,52.34],[34.39,51.77],[34.14,51.57],[34.22,51.26],[35.02,51.21],[35.38,50.77],[35.36,50.58],[36.63,50.23],[37.39,50.38],[38.01,49.92],[38.59,49.93],[40.07,49.6],[40.08,49.31],[39.67,48.78],[39.9,48.23],[39.74,47.9],[38.77,47.83],[38.26,47.55],[38.22,47.1],[37.43,47.02],[36.76,46.7],[35.82,46.65],[34.96,46.27],[35.01,45.74],[34.86,45.77],[34.73,45.97],[34.41,46.01],[33.7,46.22],[33.44,45.97],[33.3,46.08],[31.74,46.33],[31.68,46.71],[30.75,46.58],[30.38,46.03],[29.6,45.29],[29.15,45.46],[28.68,45.3],[28.23,45.49],[28.49,45.6],[28.66,45.94],[28.93,46.26],[28.86,46.44],[29.07,46.52],[29.17,46.38],[29.76,46.35],[30.02,46.42],[29.84,46.53],[29.91,46.67],[29.56,46.93],[29.42,47.35],[29.05,47.51],[29.12,47.85],[28.67,48.12],[28.26,48.16],[27.52,48.47],[26.86,48.37],[26.62,48.22],[26.2,48.22],[25.95,47.99],[25.21,47.89],[24.87,47.74],[24.4,47.98],[23.76,47.99],[23.14,48.1],[22.71,47.88],[22.64,48.15],[22.09,48.42],[22.28,48.83],[22.56,49.09],[22.78,49.03],[22.52,49.48],[23.43,50.31],[23.92,50.42],[24.03,50.71],[23.53,51.58],[24.01,51.62],[24.55,51.89],[25.33,51.91],[26.34,51.83],[27.45,51.59],[28.24,51.57],[28.62,51.43],[28.99,51.6],[29.25,51.37],[30.16,51.42],[30.56,51.32],[30.62,51.82],[30.93,52.04],[31.79,52.1]],
  ],
  ISR: [
    [[35.72,32.71],[35.55,32.39],[35.18,32.53],[34.97,31.87],[35.23,31.75],[34.97,31.62],[34.93,31.35],[35.4,31.49],[35.42,31.1],[34.92,29.5],[34.82,29.76],[34.27,31.22],[34.27,31.22],[34.27,31.22],[34.56,31.55],[34.49,31.61],[34.75,32.07],[34.96,32.83],[35.1,33.08],[35.13,33.09],[35.46,33.09],[35.55,33.26],[35.82,33.28],[35.84,32.87],[35.7,32.72],[35.72,32.71]],
  ],
  PSE: [
    [[35.4,31.49],[34.93,31.35],[34.97,31.62],[35.23,31.75],[34.97,31.87],[35.18,32.53],[35.55,32.39],[35.55,31.78],[35.4,31.49]],
  ],
  LBN: [
    [[35.82,33.28],[35.55,33.26],[35.46,33.09],[35.13,33.09],[35.48,33.91],[35.98,34.61],[36,34.64],[36.45,34.59],[36.61,34.2],[36.07,33.82],[35.82,33.28]],
  ],
  SYR: [
    [[35.72,32.71],[35.7,32.72],[35.84,32.87],[35.82,33.28],[36.07,33.82],[36.61,34.2],[36.45,34.59],[36,34.64],[35.91,35.41],[36.15,35.82],[36.42,36.04],[36.69,36.26],[36.74,36.82],[37.07,36.62],[38.17,36.9],[38.7,36.71],[39.52,36.72],[40.67,37.09],[41.21,37.07],[42.35,37.23],[41.84,36.61],[41.29,36.36],[41.38,35.63],[41.01,34.42],[38.79,33.38],[36.83,32.31],[35.72,32.71]],
  ],
  BIH: [
    [[18.56,42.65],[17.67,43.03],[17.3,43.45],[16.92,43.67],[16.46,44.04],[16.24,44.35],[15.75,44.82],[15.96,45.23],[16.32,45],[16.53,45.21],[17,45.23],[17.86,45.07],[18.55,45.08],[19.01,44.86],[19.01,44.86],[19.37,44.86],[19.12,44.42],[19.6,44.04],[19.45,43.57],[19.22,43.52],[19.03,43.43],[18.71,43.2],[18.56,42.65]],
  ],
  HUN: [
    [[22.09,48.42],[22.64,48.15],[22.71,47.88],[22.1,47.67],[21.63,46.99],[21.02,46.32],[20.22,46.13],[19.6,46.17],[18.83,45.91],[18.83,45.91],[18.46,45.76],[17.63,45.95],[16.88,46.38],[16.56,46.5],[16.37,46.84],[16.2,46.85],[16.53,47.5],[16.34,47.71],[16.9,47.71],[16.98,48.12],[17.49,47.87],[17.86,47.76],[18.7,47.88],[18.78,48.08],[19.17,48.11],[19.66,48.27],[19.77,48.2],[20.24,48.33],[20.47,48.56],[20.8,48.62],[21.87,48.32],[22.09,48.42]],
  ],
  SVK: [
    [[22.56,49.09],[22.28,48.83],[22.09,48.42],[21.87,48.32],[20.8,48.62],[20.47,48.56],[20.24,48.33],[19.77,48.2],[19.66,48.27],[19.17,48.11],[18.78,48.08],[18.7,47.88],[17.86,47.76],[17.49,47.87],[16.98,48.12],[16.88,48.47],[16.96,48.6],[17.1,48.82],[17.55,48.8],[17.89,48.9],[17.91,49],[18.1,49.04],[18.17,49.27],[18.4,49.32],[18.55,49.5],[18.85,49.5],[18.91,49.44],[19.32,49.57],[19.83,49.22],[20.42,49.43],[20.89,49.33],[21.61,49.47],[22.56,49.09]],
  ],
  POL: [
    [[23.48,53.91],[23.53,53.47],[23.8,53.09],[23.8,52.69],[23.2,52.49],[23.51,52.02],[23.53,51.58],[24.03,50.71],[23.92,50.42],[23.43,50.31],[22.52,49.48],[22.78,49.03],[22.56,49.09],[21.61,49.47],[20.89,49.33],[20.42,49.43],[19.83,49.22],[19.32,49.57],[18.91,49.44],[18.85,49.5],[18.39,49.99],[17.65,50.05],[17.55,50.36],[16.87,50.47],[16.72,50.22],[16.18,50.42],[16.24,50.7],[15.49,50.78],[15.02,51.11],[14.61,51.75],[14.69,52.09],[14.44,52.62],[14.07,52.98],[14.35,53.25],[14.12,53.76],[14.8,54.05],[16.36,54.51],[17.62,54.85],[18.62,54.68],[18.7,54.44],[19.66,54.43],[20.89,54.31],[22.73,54.33],[23.24,54.22],[23.48,53.91]],
  ],
  TCD: [
    [[23.84,19.58],[23.89,15.61],[23.02,15.68],[22.57,14.94],[22.3,14.33],[22.51,14.09],[22.18,13.79],[22.3,13.37],[22.04,12.96],[21.94,12.59],[22.29,12.65],[22.5,12.26],[22.51,11.68],[22.88,11.38],[22.86,11.14],[22.23,10.97],[21.72,10.57],[21,9.48],[20.06,9.01],[19.09,9.07],[18.81,8.98],[18.91,8.63],[18.39,8.28],[17.96,7.89],[16.71,7.51],[16.46,7.73],[16.29,7.75],[16.11,7.5],[15.28,7.42],[15.44,7.69],[15.12,8.38],[14.98,8.8],[14.54,8.97],[13.95,9.55],[14.17,10.02],[14.63,9.92],[14.91,9.99],[15.47,9.98],[14.92,10.89],[14.96,11.56],[14.89,12.22],[14.5,12.86],[14.6,13.33],[13.95,13.35],[13.96,14],[13.54,14.37],[13.97,15.68],[15.25,16.63],[15.3,17.93],[15.69,19.96],[15.9,20.39],[15.49,20.73],[15.47,21.05],[15.1,21.31],[14.85,22.86],[15.86,23.41],[19.85,21.5],[23.84,19.58]],
  ],
  NER: [
    [[14.85,22.86],[15.1,21.31],[15.47,21.05],[15.49,20.73],[15.9,20.39],[15.69,19.96],[15.3,17.93],[15.25,16.63],[13.97,15.68],[13.54,14.37],[13.96,14],[13.95,13.35],[14.6,13.33],[14.5,12.86],[14.21,12.8],[14.18,12.48],[14,12.46],[13.32,13.56],[13.08,13.6],[12.3,13.04],[11.53,13.33],[10.99,13.39],[10.7,13.25],[10.11,13.28],[9.52,12.85],[9.01,12.83],[7.8,13.34],[7.33,13.1],[6.82,13.12],[6.45,13.49],[5.44,13.87],[4.37,13.75],[4.11,13.53],[3.97,12.96],[3.68,12.55],[3.61,11.66],[2.85,12.24],[2.49,12.23],[2.15,11.94],[2.18,12.63],[1.02,12.85],[0.99,13.34],[0.43,13.99],[0.3,14.44],[0.37,14.93],[1.02,14.97],[1.39,15.32],[2.75,15.41],[3.64,15.57],[3.72,16.18],[4.27,16.85],[4.27,19.16],[5.68,19.6],[8.57,21.57],[12,23.47],[13.58,23.04],[14.14,22.49],[14.85,22.86]],
  ],
  MLI: [
    [[-11.51,12.44],[-11.47,12.75],[-11.55,13.14],[-11.93,13.42],[-12.12,13.99],[-12.17,14.62],[-11.83,14.8],[-11.67,15.39],[-11.35,15.41],[-10.65,15.13],[-10.09,15.33],[-9.7,15.26],[-9.55,15.49],[-5.54,15.5],[-5.32,16.2],[-5.49,16.33],[-5.97,20.64],[-6.45,24.96],[-4.92,24.97],[-1.55,22.79],[1.82,20.61],[2.06,20.14],[2.68,19.86],[3.15,19.69],[3.16,19.06],[4.27,19.16],[4.27,16.85],[3.72,16.18],[3.64,15.57],[2.75,15.41],[1.39,15.32],[1.02,14.97],[0.37,14.93],[-0.27,14.92],[-0.52,15.12],[-1.07,14.97],[-2,14.56],[-2.19,14.25],[-2.97,13.8],[-3.1,13.54],[-3.52,13.34],[-4.01,13.47],[-4.28,13.23],[-4.43,12.54],[-5.22,11.71],[-5.2,11.38],[-5.47,10.95],[-5.4,10.37],[-5.82,10.22],[-6.05,10.1],[-6.21,10.52],[-6.49,10.41],[-6.67,10.43],[-6.85,10.14],[-7.62,10.15],[-7.9,10.3],[-8.03,10.21],[-8.34,10.49],[-8.28,10.79],[-8.41,10.91],[-8.62,10.81],[-8.58,11.14],[-8.38,11.39],[-8.79,11.81],[-8.91,12.09],[-9.13,12.31],[-9.33,12.33],[-9.57,12.19],[-9.89,12.06],[-10.17,11.84],[-10.59,11.92],[-10.87,12.18],[-11.04,12.21],[-11.3,12.08],[-11.46,12.08],[-11.51,12.44]],
  ],
  MRT: [
    [[-17.06,21],[-16.85,21.33],[-12.93,21.33],[-13.12,22.77],[-12.87,23.28],[-11.94,23.37],[-11.97,25.93],[-8.69,25.88],[-8.68,27.4],[-4.92,24.97],[-6.45,24.96],[-5.97,20.64],[-5.49,16.33],[-5.32,16.2],[-5.54,15.5],[-9.55,15.49],[-9.7,15.26],[-10.09,15.33],[-10.65,15.13],[-11.35,15.41],[-11.67,15.39],[-11.83,14.8],[-12.17,14.62],[-12.83,15.3],[-13.44,16.04],[-14.1,16.3],[-14.58,16.6],[-15.14,16.59],[-15.62,16.37],[-16.12,16.46],[-16.46,16.14],[-16.55,16.67],[-16.27,17.17],[-16.15,18.11],[-16.26,19.1],[-16.38,19.59],[-16.28,20.09],[-16.54,20.57],[-17.06,21]],
  ],
  MAR: [
    [[-2.17,35.17],[-1.79,34.53],[-1.73,33.92],[-1.39,32.86],[-1.12,32.65],[-1.31,32.26],[-2.62,32.09],[-3.07,31.72],[-3.65,31.64],[-3.69,30.9],[-4.86,30.5],[-5.24,30],[-6.06,29.73],[-7.06,29.58],[-8.67,28.84],[-8.67,27.66],[-8.82,27.66],[-8.79,27.12],[-9.41,27.09],[-9.74,26.86],[-10.19,26.86],[-10.55,26.99],[-11.39,26.88],[-11.72,26.1],[-12.03,26.03],[-12.5,24.77],[-13.89,23.69],[-14.22,22.31],[-14.63,21.86],[-14.75,21.5],[-17,21.42],[-17.02,21.42],[-16.97,21.89],[-16.59,22.16],[-16.26,22.68],[-16.33,23.02],[-15.98,23.72],[-15.43,24.36],[-15.09,24.52],[-14.82,25.1],[-14.8,25.64],[-14.44,26.25],[-13.77,26.62],[-13.14,27.64],[-13.12,27.65],[-12.62,28.04],[-11.69,28.15],[-10.9,28.83],[-10.4,29.1],[-9.56,29.93],[-9.81,31.18],[-9.43,32.04],[-9.3,32.56],[-8.66,33.24],[-7.65,33.7],[-6.91,34.11],[-6.24,35.15],[-5.93,35.76],[-5.19,35.76],[-4.59,35.33],[-3.64,35.4],[-2.6,35.18],[-2.17,35.17]],
  ],
  DZA: [
    [[-8.68,27.4],[-8.67,27.59],[-8.67,27.66],[-8.67,28.84],[-7.06,29.58],[-6.06,29.73],[-5.24,30],[-4.86,30.5],[-3.69,30.9],[-3.65,31.64],[-3.07,31.72],[-2.62,32.09],[-1.31,32.26],[-1.12,32.65],[-1.39,32.86],[-1.73,33.92],[-1.79,34.53],[-2.17,35.17],[-1.21,35.71],[-0.13,35.89],[0.5,36.3],[1.47,36.61],[3.16,36.78],[4.82,36.87],[5.32,36.72],[6.26,37.11],[7.33,37.12],[7.74,36.89],[8.42,36.95],[8.22,36.43],[8.38,35.48],[8.14,34.66],[7.52,34.1],[7.61,33.34],[8.43,32.75],[8.44,32.51],[9.06,32.1],[9.48,30.31],[9.81,29.42],[9.86,28.96],[9.68,28.14],[9.76,27.69],[9.63,27.14],[9.72,26.51],[9.32,26.09],[9.91,25.37],[9.95,24.94],[10.3,24.38],[10.77,24.56],[11.56,24.1],[12,23.47],[8.57,21.57],[5.68,19.6],[4.27,19.16],[3.16,19.06],[3.15,19.69],[2.68,19.86],[2.06,20.14],[1.82,20.61],[-1.55,22.79],[-4.92,24.97],[-8.68,27.4]],
  ],
  TUN: [
    [[9.48,30.31],[9.06,32.1],[8.44,32.51],[8.43,32.75],[7.61,33.34],[7.52,34.1],[8.14,34.66],[8.38,35.48],[8.22,36.43],[8.42,36.95],[9.51,37.35],[10.21,37.23],[10.18,36.72],[11.03,37.09],[11.1,36.9],[10.6,36.41],[10.59,35.95],[10.94,35.7],[10.81,34.83],[10.15,34.33],[10.34,33.79],[10.86,33.77],[11.11,33.29],[11.49,33.14],[11.43,32.37],[10.94,32.08],[10.64,31.76],[9.95,31.38],[10.06,30.96],[9.97,30.54],[9.48,30.31]],
  ],
  LBY: [
    [[25,22],[25,20],[23.85,20],[23.84,19.58],[19.85,21.5],[15.86,23.41],[14.85,22.86],[14.14,22.49],[13.58,23.04],[12,23.47],[11.56,24.1],[10.77,24.56],[10.3,24.38],[9.95,24.94],[9.91,25.37],[9.32,26.09],[9.72,26.51],[9.63,27.14],[9.76,27.69],[9.68,28.14],[9.86,28.96],[9.81,29.42],[9.48,30.31],[9.97,30.54],[10.06,30.96],[9.95,31.38],[10.64,31.76],[10.94,32.08],[11.43,32.37],[11.49,33.14],[12.66,32.79],[13.08,32.88],[13.92,32.71],[15.25,32.27],[15.71,31.38],[16.61,31.18],[18.02,30.76],[19.09,30.27],[19.57,30.53],[20.05,30.99],[19.82,31.75],[20.13,32.24],[20.85,32.71],[21.54,32.84],[22.9,32.64],[23.24,32.19],[23.61,32.19],[23.93,32.02],[24.92,31.9],[25.16,31.57],[24.8,31.09],[24.96,30.66],[24.7,30.04],[25,29.24],[25,25.68],[25,22]],
  ],
  PAK: [
    [[77.84,35.49],[76.87,34.65],[75.76,34.5],[74.24,34.75],[73.75,34.32],[74.1,33.44],[74.45,32.76],[75.26,32.27],[74.41,31.69],[74.42,30.98],[73.45,29.98],[72.82,28.96],[71.78,27.91],[70.62,27.99],[69.51,26.94],[70.17,26.49],[70.28,25.72],[70.84,25.22],[71.04,24.36],[68.84,24.36],[68.18,23.69],[67.44,23.94],[67.15,24.66],[66.37,25.43],[64.53,25.24],[62.91,25.22],[61.5,25.08],[61.87,26.24],[63.32,26.76],[63.23,27.22],[62.76,27.38],[62.73,28.26],[61.77,28.7],[61.37,29.3],[60.87,29.83],[62.55,29.32],[63.55,29.47],[64.15,29.34],[64.35,29.56],[65.05,29.47],[66.35,29.89],[66.38,30.74],[66.94,31.3],[67.68,31.3],[67.79,31.58],[68.56,31.71],[68.93,31.62],[69.32,31.9],[69.26,32.5],[69.69,33.11],[70.32,33.36],[69.93,34.02],[70.88,33.99],[71.16,34.35],[71.12,34.73],[71.61,35.15],[71.5,35.65],[71.26,36.07],[71.85,36.51],[72.92,36.72],[74.07,36.84],[74.58,37.02],[75.16,37.13],[75.9,36.67],[76.19,35.9],[77.84,35.49]],
  ],
  IND: [
    [[97.33,28.26],[97.4,27.88],[97.05,27.7],[97.13,27.08],[96.42,27.26],[95.12,26.57],[95.16,26],[94.6,25.16],[94.55,24.68],[94.11,23.85],[93.33,24.08],[93.29,23.04],[93.06,22.7],[93.17,22.28],[92.67,22.04],[92.15,23.63],[91.87,23.62],[91.71,22.99],[91.16,23.5],[91.47,24.07],[91.92,24.13],[92.38,24.98],[91.8,25.15],[90.87,25.13],[89.92,25.27],[89.83,25.97],[89.36,26.01],[88.56,26.45],[88.21,25.77],[88.93,25.24],[88.31,24.87],[88.08,24.5],[88.7,24.23],[88.53,23.63],[88.88,22.88],[89.03,22.06],[88.89,21.69],[88.21,21.7],[86.98,21.5],[87.03,20.74],[86.5,20.15],[85.06,19.48],[83.94,18.3],[83.19,17.67],[82.19,17.02],[82.19,16.56],[81.69,16.31],[80.79,15.95],[80.32,15.9],[80.03,15.14],[80.23,13.84],[80.29,13.01],[79.86,12.06],[79.86,10.36],[79.34,10.31],[78.89,9.55],[79.19,9.22],[78.28,8.93],[77.94,8.25],[77.54,7.97],[76.59,8.9],[76.13,10.3],[75.75,11.31],[75.4,11.78],[74.86,12.74],[74.62,13.99],[74.44,14.62],[73.53,15.99],[73.12,17.93],[72.82,19.21],[72.82,20.42],[72.63,21.36],[71.18,20.76],[70.47,20.88],[69.16,22.09],[69.64,22.45],[69.35,22.84],[68.18,23.69],[68.84,24.36],[71.04,24.36],[70.84,25.22],[70.28,25.72],[70.17,26.49],[69.51,26.94],[70.62,27.99],[71.78,27.91],[72.82,28.96],[73.45,29.98],[74.42,30.98],[74.41,31.69],[75.26,32.27],[74.45,32.76],[74.1,33.44],[73.75,34.32],[74.24,34.75],[75.76,34.5],[76.87,34.65],[77.84,35.49],[78.91,34.32],[78.81,33.51],[79.21,32.99],[79.18,32.48],[78.46,32.62],[78.74,31.52],[79.72,30.88],[81.11,30.18],[80.48,29.73],[80.09,28.79],[81.06,28.42],[82,27.93],[83.3,27.36],[84.68,27.23],[85.25,26.73],[86.02,26.63],[87.23,26.4],[88.06,26.41],[88.17,26.81],[88.04,27.45],[88.12,27.88],[88.73,28.09],[88.81,27.3],[88.84,27.1],[89.74,26.72],[90.37,26.88],[91.22,26.81],[92.03,26.84],[92.1,27.45],[91.7,27.77],[92.5,27.9],[93.41,28.64],[94.57,29.28],[95.4,29.03],[96.12,29.45],[96.59,28.83],[96.25,28.41],[97.33,28.26]],
  ],
  NPL: [
    [[88.12,27.88],[88.04,27.45],[88.17,26.81],[88.06,26.41],[87.23,26.4],[86.02,26.63],[85.25,26.73],[84.68,27.23],[83.3,27.36],[82,27.93],[81.06,28.42],[80.09,28.79],[80.48,29.73],[81.11,30.18],[81.53,30.42],[82.33,30.12],[83.34,29.46],[83.9,29.32],[84.23,28.84],[85.01,28.64],[85.82,28.2],[86.95,27.97],[88.12,27.88]],
  ],
  BGD: [
    [[92.67,22.04],[92.65,21.32],[92.3,21.48],[92.37,20.67],[92.08,21.19],[92.03,21.7],[91.83,22.18],[91.42,22.77],[90.5,22.81],[90.59,22.39],[90.27,21.84],[89.85,22.04],[89.7,21.86],[89.42,21.97],[89.03,22.06],[88.88,22.88],[88.53,23.63],[88.7,24.23],[88.08,24.5],[88.31,24.87],[88.93,25.24],[88.21,25.77],[88.56,26.45],[89.36,26.01],[89.83,25.97],[89.92,25.27],[90.87,25.13],[91.8,25.15],[92.38,24.98],[91.92,24.13],[91.47,24.07],[91.16,23.5],[91.71,22.99],[91.87,23.62],[92.15,23.63],[92.67,22.04]],
  ],
  GNB: [
    [[-16.68,12.38],[-16.15,12.55],[-15.82,12.52],[-15.55,12.63],[-13.7,12.59],[-13.72,12.25],[-13.83,12.14],[-13.74,11.81],[-13.9,11.68],[-14.12,11.68],[-14.38,11.51],[-14.69,11.53],[-15.13,11.04],[-15.66,11.46],[-16.09,11.52],[-16.31,11.81],[-16.31,11.96],[-16.61,12.17],[-16.68,12.38]],
  ],
  GIN: [
    [[-13.7,12.59],[-13.22,12.58],[-12.5,12.33],[-12.28,12.35],[-12.2,12.47],[-11.66,12.39],[-11.51,12.44],[-11.46,12.08],[-11.3,12.08],[-11.04,12.21],[-10.87,12.18],[-10.59,11.92],[-10.17,11.84],[-9.89,12.06],[-9.57,12.19],[-9.33,12.33],[-9.13,12.31],[-8.91,12.09],[-8.79,11.81],[-8.38,11.39],[-8.58,11.14],[-8.62,10.81],[-8.41,10.91],[-8.28,10.79],[-8.34,10.49],[-8.03,10.21],[-8.23,10.13],[-8.31,9.79],[-8.08,9.38],[-7.83,8.58],[-8.2,8.46],[-8.3,8.32],[-8.22,8.12],[-8.28,7.69],[-8.44,7.69],[-8.72,7.71],[-8.93,7.31],[-9.21,7.31],[-9.4,7.53],[-9.34,7.93],[-9.76,8.54],[-10.02,8.43],[-10.23,8.41],[-10.51,8.35],[-10.49,8.72],[-10.65,8.98],[-10.62,9.27],[-10.84,9.69],[-11.12,10.05],[-11.92,10.05],[-12.15,9.86],[-12.43,9.84],[-12.6,9.62],[-12.71,9.34],[-13.25,8.9],[-13.69,9.49],[-14.07,9.89],[-14.33,10.02],[-14.58,10.21],[-14.69,10.66],[-14.84,10.88],[-15.13,11.04],[-14.69,11.53],[-14.38,11.51],[-14.12,11.68],[-13.9,11.68],[-13.74,11.81],[-13.83,12.14],[-13.72,12.25],[-13.7,12.59]],
  ],
  SEN: [
    [[-16.71,13.59],[-17.13,14.37],[-17.63,14.73],[-17.19,14.92],[-16.7,15.62],[-16.46,16.14],[-16.12,16.46],[-15.62,16.37],[-15.14,16.59],[-14.58,16.6],[-14.1,16.3],[-13.44,16.04],[-12.83,15.3],[-12.17,14.62],[-12.12,13.99],[-11.93,13.42],[-11.55,13.14],[-11.47,12.75],[-11.51,12.44],[-11.66,12.39],[-12.2,12.47],[-12.28,12.35],[-12.5,12.33],[-13.22,12.58],[-13.7,12.59],[-15.55,12.63],[-15.82,12.52],[-16.15,12.55],[-16.68,12.38],[-16.84,13.15],[-15.93,13.13],[-15.69,13.27],[-15.51,13.28],[-15.14,13.51],[-14.71,13.3],[-14.28,13.28],[-13.84,13.51],[-14.05,13.79],[-14.38,13.63],[-14.69,13.63],[-15.08,13.88],[-15.4,13.86],[-15.62,13.62],[-16.71,13.59]],
  ],
  GHA: [
    [[0.02,11.02],[-0.05,10.71],[0.37,10.19],[0.37,9.47],[0.46,8.68],[0.71,8.31],[0.49,7.41],[0.57,6.91],[0.84,6.28],[1.06,5.93],[-0.51,5.34],[-1.06,5],[-1.96,4.71],[-2.86,4.99],[-2.81,5.39],[-3.24,6.25],[-2.98,7.38],[-2.56,8.22],[-2.83,9.64],[-2.96,10.4],[-2.94,10.96],[-1.2,11.01],[-0.76,10.94],[-0.44,11.1],[0.02,11.02]],
  ],
  MMR: [
    [[100.12,20.42],[99.54,20.19],[98.96,19.75],[98.25,19.71],[97.8,18.63],[97.38,18.45],[97.86,17.57],[98.49,16.84],[98.9,16.18],[98.54,15.31],[98.19,15.12],[98.43,14.62],[99.1,13.83],[99.21,13.27],[99.2,12.8],[99.59,11.89],[99.04,10.96],[98.55,9.93],[98.46,10.68],[98.76,11.44],[98.43,12.03],[98.51,13.12],[98.1,13.64],[97.78,14.84],[97.6,16.1],[97.16,16.93],[96.51,16.43],[95.37,15.71],[94.81,15.8],[94.19,16.04],[94.53,17.28],[94.32,18.21],[93.54,19.37],[93.66,19.73],[93.08,19.86],[92.37,20.67],[92.3,21.48],[92.65,21.32],[92.67,22.04],[93.17,22.28],[93.06,22.7],[93.29,23.04],[93.33,24.08],[94.11,23.85],[94.55,24.68],[94.6,25.16],[95.16,26],[95.12,26.57],[96.42,27.26],[97.13,27.08],[97.05,27.7],[97.4,27.88],[97.33,28.26],[97.91,28.34],[98.25,27.75],[98.68,27.51],[98.71,26.74],[98.67,25.92],[97.72,25.08],[97.6,23.9],[98.66,24.06],[98.9,23.14],[99.53,22.95],[99.24,22.12],[99.98,21.74],[100.42,21.56],[101.15,21.85],[101.18,21.44],[100.33,20.79],[100.12,20.42]],
  ],
  CHN: [
    [[80.26,42.35],[80.18,42.92],[80.87,43.18],[79.97,44.92],[81.95,45.32],[82.46,45.54],[83.18,47.33],[85.16,47],[85.72,47.45],[85.77,48.46],[86.6,48.55],[87.36,49.21],[87.75,49.3],[88.01,48.6],[88.85,48.07],[90.28,47.69],[90.97,46.89],[90.59,45.72],[90.95,45.29],[92.13,45.12],[93.48,44.98],[94.69,44.35],[95.31,44.24],[95.76,43.32],[96.35,42.73],[97.45,42.75],[99.52,42.52],[100.85,42.66],[101.83,42.51],[103.31,41.91],[104.52,41.91],[104.96,41.6],[106.13,42.13],[107.74,42.48],[109.24,42.52],[110.41,42.87],[111.13,43.41],[111.83,43.74],[111.67,44.07],[111.35,44.46],[111.87,45.1],[112.44,45.01],[113.46,44.81],[114.46,45.34],[115.99,45.73],[116.72,46.39],[117.42,46.67],[118.87,46.81],[119.66,46.69],[119.77,47.05],[118.87,47.75],[118.06,48.07],[117.3,47.7],[116.31,47.85],[115.74,47.73],[115.49,48.14],[116.19,49.13],[116.68,49.89],[117.88,49.51],[119.29,50.14],[119.28,50.58],[120.18,51.64],[120.74,51.96],[120.73,52.52],[120.18,52.75],[121,53.25],[122.25,53.43],[123.57,53.46],[125.07,53.16],[125.95,52.79],[126.56,51.78],[126.94,51.35],[127.29,50.74],[127.66,49.76],[129.4,49.44],[130.58,48.73],[130.99,47.79],[132.51,47.79],[133.37,48.18],[135.03,48.48],[134.5,47.58],[134.11,47.21],[133.77,46.12],[133.1,45.14],[131.88,45.32],[131.03,44.97],[131.29,44.11],[131.14,42.93],[130.63,42.9],[130.64,42.4],[129.99,42.99],[129.6,42.42],[128.05,41.99],[128.21,41.47],[127.34,41.5],[126.87,41.82],[126.18,41.11],[125.08,40.57],[124.27,39.93],[122.87,39.64],[122.13,39.17],[121.05,38.9],[121.59,39.36],[121.38,39.75],[122.17,40.42],[121.64,40.95],[120.77,40.59],[119.64,39.9],[119.02,39.25],[118.04,39.2],[117.53,38.74],[118.06,38.06],[118.88,37.9],[118.91,37.45],[119.7,37.16],[120.82,37.87],[121.71,37.48],[122.36,37.45],[122.52,36.93],[121.1,36.65],[120.64,36.11],[119.66,35.61],[119.15,34.91],[120.23,34.36],[120.62,33.38],[121.23,32.46],[121.91,31.69],[121.89,30.95],[121.26,30.68],[121.5,30.14],[122.09,29.83],[121.94,29.02],[121.68,28.23],[121.13,28.14],[120.4,27.05],[119.59,25.74],[118.66,24.55],[117.28,23.62],[115.89,22.78],[114.76,22.67],[114.15,22.22],[113.81,22.55],[113.24,22.05],[111.84,21.55],[110.79,21.4],[110.44,20.34],[109.89,20.28],[109.63,21.01],[109.86,21.4],[108.52,21.72],[108.05,21.55],[107.04,21.81],[106.57,22.22],[106.73,22.79],[105.81,22.98],[105.33,23.35],[104.48,22.82],[103.5,22.7],[102.71,22.71],[102.17,22.46],[101.65,22.32],[101.8,21.17],[101.27,21.2],[101.18,21.44],[101.15,21.85],[100.42,21.56],[99.98,21.74],[99.24,22.12],[99.53,22.95],[98.9,23.14],[98.66,24.06],[97.6,23.9],[97.72,25.08],[98.67,25.92],[98.71,26.74],[98.68,27.51],[98.25,27.75],[97.91,28.34],[97.33,28.26],[96.25,28.41],[96.59,28.83],[96.12,29.45],[95.4,29.03],[94.57,29.28],[93.41,28.64],[92.5,27.9],[91.7,27.77],[91.26,28.04],[90.73,28.06],[90.02,28.3],[89.48,28.04],[88.81,27.3],[88.73,28.09],[88.12,27.88],[86.95,27.97],[85.82,28.2],[85.01,28.64],[84.23,28.84],[83.9,29.32],[83.34,29.46],[82.33,30.12],[81.53,30.42],[81.11,30.18],[79.72,30.88],[78.74,31.52],[78.46,32.62],[79.18,32.48],[79.21,32.99],[78.81,33.51],[78.91,34.32],[77.84,35.49],[76.19,35.9],[75.9,36.67],[75.16,37.13],[74.98,37.42],[74.83,37.99],[74.86,38.38],[74.26,38.61],[73.93,38.51],[73.68,39.43],[73.96,39.66],[73.82,39.89],[74.78,40.37],[75.47,40.56],[76.53,40.43],[76.9,41.07],[78.19,41.19],[78.54,41.58],[80.12,42.12],[80.26,42.35]],
  ],
  LKA: [
    [[81.79,7.52],[81.64,6.48],[81.22,6.2],[80.35,5.97],[79.87,6.76],[79.7,8.2],[80.15,9.82],[80.84,9.27],[81.3,8.56],[81.79,7.52]],
  ],
  BLR: [
    [[28.18,56.17],[29.23,55.92],[29.37,55.67],[29.9,55.79],[30.87,55.55],[30.97,55.08],[30.76,54.81],[31.38,54.16],[31.79,53.97],[31.73,53.79],[32.41,53.62],[32.69,53.35],[32.3,53.13],[31.5,53.17],[31.31,53.07],[31.54,52.74],[31.79,52.1],[31.79,52.1],[30.93,52.04],[30.62,51.82],[30.56,51.32],[30.16,51.42],[29.25,51.37],[28.99,51.6],[28.62,51.43],[28.24,51.57],[27.45,51.59],[26.34,51.83],[25.33,51.91],[24.55,51.89],[24.01,51.62],[23.53,51.58],[23.51,52.02],[23.2,52.49],[23.8,52.69],[23.8,53.09],[23.53,53.47],[23.48,53.91],[24.45,53.91],[25.54,54.28],[25.77,54.85],[26.59,55.17],[26.49,55.62],[27.1,55.78],[28.18,56.17]],
  ],
  ALB: [
    [[21.02,40.84],[21,40.58],[20.67,40.44],[20.61,40.11],[20.15,39.62],[19.98,39.69],[19.96,39.92],[19.41,40.25],[19.32,40.73],[19.4,41.41],[19.54,41.72],[19.37,41.88],[19.37,41.88],[19.3,42.2],[19.74,42.69],[19.8,42.5],[20.07,42.59],[20.28,42.32],[20.52,42.22],[20.59,41.86],[20.59,41.86],[20.46,41.52],[20.61,41.09],[21.02,40.84]],
  ],
  MKD: [
    [[22.38,42.32],[22.88,42],[22.95,41.34],[22.76,41.3],[22.6,41.13],[22.06,41.15],[21.67,40.93],[21.02,40.84],[20.61,41.09],[20.46,41.52],[20.59,41.86],[20.59,41.86],[20.72,41.85],[20.76,42.05],[21.35,42.21],[21.58,42.25],[21.92,42.3],[22.38,42.32]],
  ],
  MNE: [
    [[20.07,42.59],[19.8,42.5],[19.74,42.69],[19.3,42.2],[19.37,41.88],[19.16,41.96],[18.88,42.28],[18.45,42.48],[18.56,42.65],[18.71,43.2],[19.03,43.43],[19.22,43.52],[19.48,43.35],[19.63,43.21],[19.96,43.11],[20.34,42.9],[20.26,42.81],[20.07,42.59]],
  ],
  CYP: [
    [[32.73,35.14],[32.92,35.09],[33.19,35.17],[33.38,35.16],[33.46,35.1],[33.48,35],[33.53,35.04],[33.68,35.02],[33.87,35.09],[33.97,35.06],[34,34.98],[32.98,34.57],[32.49,34.7],[32.26,35.1],[32.73,35.14]],
  ],
  BGR: [
    [[22.66,44.23],[22.94,43.82],[23.33,43.9],[24.1,43.74],[25.57,43.69],[26.07,43.94],[27.24,44.18],[27.97,43.81],[28.56,43.71],[28.04,43.29],[27.67,42.58],[28,42.01],[27.14,42.14],[26.12,41.83],[26.11,41.33],[25.2,41.23],[24.49,41.58],[23.69,41.31],[22.95,41.34],[22.88,42],[22.38,42.32],[22.55,42.46],[22.44,42.58],[22.6,42.9],[22.99,43.21],[22.5,43.64],[22.41,44.01],[22.66,44.23]],
  ],
  SRB: [
    [[18.83,45.91],[18.83,45.91],[19.6,46.17],[20.22,46.13],[20.76,45.73],[20.87,45.42],[21.48,45.18],[21.56,44.77],[22.15,44.48],[22.46,44.7],[22.71,44.58],[22.47,44.41],[22.66,44.23],[22.41,44.01],[22.5,43.64],[22.99,43.21],[22.6,42.9],[22.44,42.58],[22.55,42.46],[22.38,42.32],[21.92,42.3],[21.58,42.25],[21.54,42.32],[21.66,42.44],[21.78,42.68],[21.63,42.68],[21.44,42.86],[21.27,42.91],[21.14,43.07],[20.96,43.13],[20.81,43.27],[20.64,43.22],[20.5,42.88],[20.26,42.81],[20.34,42.9],[19.96,43.11],[19.63,43.21],[19.48,43.35],[19.22,43.52],[19.45,43.57],[19.6,44.04],[19.12,44.42],[19.37,44.86],[19.01,44.86],[19.01,44.86],[19.39,45.24],[19.07,45.52],[18.83,45.91]],
  ],
  HRV: [
    [[16.56,46.5],[16.88,46.38],[17.63,45.95],[18.46,45.76],[18.83,45.91],[19.07,45.52],[19.39,45.24],[19.01,44.86],[18.55,45.08],[17.86,45.07],[17,45.23],[16.53,45.21],[16.32,45],[15.96,45.23],[15.75,44.82],[16.24,44.35],[16.46,44.04],[16.92,43.67],[17.3,43.45],[17.67,43.03],[18.56,42.65],[18.45,42.48],[18.45,42.48],[17.51,42.85],[16.93,43.21],[16.02,43.51],[15.17,44.24],[15.38,44.32],[14.92,44.74],[14.9,45.08],[14.26,45.23],[13.95,44.8],[13.66,45.14],[13.68,45.48],[13.72,45.5],[14.41,45.47],[14.6,45.63],[14.94,45.47],[15.33,45.45],[15.32,45.73],[15.67,45.83],[15.77,46.24],[16.56,46.5]],
  ],
  EGY: [
    [[36.87,22],[32.9,22],[29.02,22],[25,22],[25,25.68],[25,29.24],[24.7,30.04],[24.96,30.66],[24.8,31.09],[25.16,31.57],[26.5,31.59],[27.46,31.32],[28.45,31.03],[28.91,30.87],[29.68,31.19],[30.1,31.47],[30.98,31.56],[31.69,31.43],[31.96,30.93],[32.19,31.26],[32.99,31.02],[33.77,30.97],[34.27,31.22],[34.27,31.22],[34.82,29.76],[34.92,29.5],[34.64,29.1],[34.43,28.34],[34.15,27.82],[33.92,27.65],[33.59,27.97],[33.14,28.42],[32.42,29.85],[32.32,29.76],[32.73,28.71],[33.35,27.7],[34.1,26.14],[34.47,25.6],[34.8,25.03],[35.69,23.93],[35.49,23.75],[35.53,23.1],[36.69,22.2],[36.87,22]],
  ],
  SDN: [
    [[24.57,8.23],[23.81,8.67],[23.46,8.95],[23.39,9.27],[23.56,9.68],[23.55,10.09],[22.98,10.71],[22.86,11.14],[22.88,11.38],[22.51,11.68],[22.5,12.26],[22.29,12.65],[21.94,12.59],[22.04,12.96],[22.3,13.37],[22.18,13.79],[22.51,14.09],[22.3,14.33],[22.57,14.94],[23.02,15.68],[23.89,15.61],[23.84,19.58],[23.85,20],[25,20],[25,22],[29.02,22],[32.9,22],[36.87,22],[37.19,21.02],[36.97,20.84],[37.11,19.81],[37.48,18.61],[37.86,18.37],[38.41,18],[37.9,17.43],[37.17,17.26],[36.85,16.96],[36.75,16.29],[36.32,14.82],[36.43,14.42],[36.27,13.56],[35.86,12.58],[35.26,12.08],[34.83,11.32],[34.73,10.91],[34.26,10.63],[33.96,9.58],[33.97,8.68],[33.96,9.46],[33.82,9.48],[33.84,9.98],[33.72,10.33],[33.21,10.72],[33.09,11.44],[33.21,12.18],[32.74,12.25],[32.67,12.02],[32.07,11.97],[32.31,11.68],[32.4,11.08],[31.85,10.53],[31.35,9.81],[30.84,9.71],[30,10.29],[29.62,10.08],[29.52,9.79],[29,9.6],[28.97,9.4],[27.97,9.4],[27.83,9.6],[27.11,9.64],[26.75,9.47],[26.48,9.55],[25.96,10.14],[25.79,10.41],[25.07,10.27],[24.79,9.81],[24.54,8.92],[24.19,8.73],[23.89,8.62],[24.57,8.23]],
  ],
  SSD: [
    [[30.83,3.51],[29.95,4.17],[29.72,4.6],[29.16,4.39],[28.7,4.46],[28.43,4.29],[27.98,4.41],[27.37,5.23],[27.21,5.55],[26.47,5.95],[26.21,6.55],[25.8,6.98],[25.12,7.5],[25.11,7.83],[24.57,8.23],[23.89,8.62],[24.19,8.73],[24.54,8.92],[24.79,9.81],[25.07,10.27],[25.79,10.41],[25.96,10.14],[26.48,9.55],[26.75,9.47],[27.11,9.64],[27.83,9.6],[27.97,9.4],[28.97,9.4],[29,9.6],[29.52,9.79],[29.62,10.08],[30,10.29],[30.84,9.71],[31.35,9.81],[31.85,10.53],[32.4,11.08],[32.31,11.68],[32.07,11.97],[32.67,12.02],[32.74,12.25],[33.21,12.18],[33.09,11.44],[33.21,10.72],[33.72,10.33],[33.84,9.98],[33.82,9.48],[33.96,9.46],[33.97,8.68],[33.83,8.38],[33.29,8.35],[32.95,7.78],[33.57,7.71],[34.08,7.23],[34.25,6.83],[34.71,6.59],[35.3,5.51],[34.62,4.85],[34.01,4.25],[33.39,3.79],[32.69,3.79],[31.88,3.56],[31.25,3.78],[30.83,3.51]],
  ],
  ETH: [
    [[47.79,8],[44.96,5],[43.66,4.96],[42.77,4.25],[42.13,4.23],[41.86,3.92],[41.17,3.92],[40.77,4.26],[39.85,3.84],[39.56,3.42],[38.89,3.5],[38.67,3.62],[38.44,3.59],[38.12,3.6],[36.86,4.45],[36.16,4.45],[35.82,4.78],[35.82,5.34],[35.3,5.51],[34.71,6.59],[34.25,6.83],[34.08,7.23],[33.57,7.71],[32.95,7.78],[33.29,8.35],[33.83,8.38],[33.97,8.68],[33.96,9.58],[34.26,10.63],[34.73,10.91],[34.83,11.32],[35.26,12.08],[35.86,12.58],[36.27,13.56],[36.43,14.42],[37.59,14.21],[37.91,14.96],[38.51,14.51],[39.1,14.74],[39.34,14.53],[40.03,14.52],[40.9,14.12],[41.16,13.77],[41.6,13.45],[42.01,12.87],[42.35,12.54],[42,12.1],[41.66,11.63],[41.74,11.36],[41.76,11.05],[42.31,11.03],[42.55,11.11],[42.78,10.93],[42.56,10.57],[42.93,10.02],[43.3,9.54],[43.68,9.18],[46.95,8],[47.79,8]],
  ],
  BEL: [
    [[6.16,50.8],[6.04,50.13],[5.78,50.09],[5.67,49.53],[4.8,49.99],[4.29,49.91],[3.59,50.38],[3.12,50.78],[2.66,50.8],[2.51,51.15],[3.31,51.35],[3.32,51.35],[3.31,51.35],[4.05,51.27],[4.97,51.48],[5.61,51.04],[6.16,50.8]],
  ],
  NLD: [
    [[6.91,53.48],[7.09,53.14],[6.84,52.23],[6.59,51.85],[5.99,51.85],[6.16,50.8],[5.61,51.04],[4.97,51.48],[4.05,51.27],[3.31,51.35],[3.32,51.35],[3.83,51.62],[4.71,53.09],[6.07,53.51],[6.91,53.48]],
  ],
  CHE: [
    [[9.59,47.53],[9.63,47.35],[9.48,47.1],[9.93,46.92],[10.44,46.89],[10.36,46.48],[9.92,46.31],[9.18,46.44],[8.97,46.04],[8.49,46.01],[8.32,46.16],[7.76,45.82],[7.27,45.78],[6.84,45.99],[6.5,46.43],[6.02,46.27],[6.04,46.73],[6.77,47.29],[6.74,47.54],[7.19,47.45],[7.47,47.62],[8.32,47.61],[8.52,47.83],[9.59,47.53]],
  ],
  SVN: [
    [[13.81,46.51],[14.63,46.43],[15.14,46.66],[16.01,46.68],[16.2,46.85],[16.37,46.84],[16.56,46.5],[15.77,46.24],[15.67,45.83],[15.32,45.73],[15.33,45.45],[14.94,45.47],[14.6,45.63],[14.41,45.47],[13.72,45.5],[13.94,45.59],[13.7,46.02],[13.81,46.51]],
  ],
  CZE: [
    [[15.02,51.11],[15.49,50.78],[16.24,50.7],[16.18,50.42],[16.72,50.22],[16.87,50.47],[17.55,50.36],[17.65,50.05],[18.39,49.99],[18.85,49.5],[18.55,49.5],[18.4,49.32],[18.17,49.27],[18.1,49.04],[17.91,49],[17.89,48.9],[17.55,48.8],[17.1,48.82],[16.96,48.6],[16.5,48.79],[16.03,48.73],[15.25,49.04],[14.9,48.96],[14.34,48.56],[13.6,48.88],[13.03,49.31],[12.52,49.55],[12.42,49.97],[12.24,50.27],[12.97,50.48],[13.34,50.73],[14.06,50.93],[14.31,51.12],[14.57,51],[15.02,51.11]],
  ],
  TKM: [
    [[52.5,41.78],[52.94,42.12],[54.08,42.32],[54.76,42.04],[55.46,41.26],[55.97,41.31],[57.1,41.32],[56.93,41.83],[57.79,42.17],[58.63,42.75],[59.98,42.22],[60.08,41.43],[60.47,41.22],[61.55,41.27],[61.88,41.08],[62.37,40.05],[63.52,39.36],[64.17,38.89],[65.22,38.4],[66.55,37.97],[66.52,37.36],[66.22,37.39],[65.75,37.66],[65.59,37.31],[64.75,37.11],[64.55,36.31],[63.98,36.01],[63.19,35.86],[62.98,35.4],[62.23,35.27],[61.21,35.65],[61.12,36.49],[60.38,36.53],[59.23,37.41],[58.44,37.52],[57.33,38.03],[56.62,38.12],[56.18,37.94],[55.51,37.96],[54.8,37.39],[53.92,37.2],[53.74,37.91],[53.88,38.95],[53.1,39.29],[53.36,39.98],[52.69,40.03],[52.92,40.88],[53.86,40.63],[54.74,40.95],[54.01,41.55],[53.72,42.12],[52.92,41.87],[52.81,41.14],[52.5,41.78]],
  ],
  KGZ: [
    [[70.96,42.27],[71.19,42.7],[71.84,42.85],[73.49,42.5],[73.65,43.09],[74.21,43.3],[75.64,42.88],[76,42.99],[77.66,42.96],[79.14,42.86],[79.64,42.5],[80.26,42.35],[80.12,42.12],[78.54,41.58],[78.19,41.19],[76.9,41.07],[76.53,40.43],[75.47,40.56],[74.78,40.37],[73.82,39.89],[73.96,39.66],[73.68,39.43],[71.78,39.28],[70.55,39.6],[69.46,39.53],[69.56,40.1],[70.65,39.94],[71.01,40.24],[71.77,40.15],[73.06,40.87],[71.87,41.39],[71.16,41.14],[70.42,41.52],[71.26,42.17],[70.96,42.27]],
  ],
  TJK: [
    [[67.83,37.14],[68.39,38.16],[68.18,38.9],[67.44,39.14],[67.7,39.58],[68.54,39.53],[69.01,40.09],[69.33,40.73],[70.67,40.96],[70.46,40.5],[70.6,40.22],[71.01,40.24],[70.65,39.94],[69.56,40.1],[69.46,39.53],[70.55,39.6],[71.78,39.28],[73.68,39.43],[73.93,38.51],[74.26,38.61],[74.86,38.38],[74.83,37.99],[74.98,37.42],[73.95,37.42],[73.26,37.5],[72.64,37.05],[72.19,36.95],[71.84,36.74],[71.45,37.07],[71.54,37.91],[71.24,37.95],[71.35,38.26],[70.81,38.49],[70.38,38.14],[70.27,37.74],[70.12,37.59],[69.52,37.61],[69.2,37.15],[68.86,37.34],[68.14,37.02],[67.83,37.14]],
  ],
  AFG: [
    [[66.52,37.36],[67.08,37.36],[67.83,37.14],[68.14,37.02],[68.86,37.34],[69.2,37.15],[69.52,37.61],[70.12,37.59],[70.27,37.74],[70.38,38.14],[70.81,38.49],[71.35,38.26],[71.24,37.95],[71.54,37.91],[71.45,37.07],[71.84,36.74],[72.19,36.95],[72.64,37.05],[73.26,37.5],[73.95,37.42],[74.98,37.42],[75.16,37.13],[74.58,37.02],[74.07,36.84],[72.92,36.72],[71.85,36.51],[71.26,36.07],[71.5,35.65],[71.61,35.15],[71.12,34.73],[71.16,34.35],[70.88,33.99],[69.93,34.02],[70.32,33.36],[69.69,33.11],[69.26,32.5],[69.32,31.9],[68.93,31.62],[68.56,31.71],[67.79,31.58],[67.68,31.3],[66.94,31.3],[66.38,30.74],[66.35,29.89],[65.05,29.47],[64.35,29.56],[64.15,29.34],[63.55,29.47],[62.55,29.32],[60.87,29.83],[61.78,30.74],[61.7,31.38],[60.94,31.55],[60.86,32.18],[60.54,32.98],[60.96,33.53],[60.53,33.68],[60.8,34.4],[61.21,35.65],[62.23,35.27],[62.98,35.4],[63.19,35.86],[63.98,36.01],[64.55,36.31],[64.75,37.11],[65.59,37.31],[65.75,37.66],[66.22,37.39],[66.52,37.36]],
  ],
  NGA: [
    [[2.69,6.26],[2.75,7.87],[2.72,8.51],[2.91,9.14],[3.22,9.44],[3.71,10.06],[3.6,10.33],[3.8,10.73],[3.57,11.33],[3.61,11.66],[3.68,12.55],[3.97,12.96],[4.11,13.53],[4.37,13.75],[5.44,13.87],[6.45,13.49],[6.82,13.12],[7.33,13.1],[7.8,13.34],[9.01,12.83],[9.52,12.85],[10.11,13.28],[10.7,13.25],[10.99,13.39],[11.53,13.33],[12.3,13.04],[13.08,13.6],[13.32,13.56],[14,12.46],[14.18,12.48],[14.58,12.09],[14.47,11.9],[14.42,11.57],[13.57,10.8],[13.31,10.16],[13.17,9.64],[12.96,9.42],[12.75,8.72],[12.22,8.31],[12.06,7.8],[11.84,7.4],[11.75,6.98],[11.06,6.64],[10.5,7.06],[10.12,7.04],[9.52,6.45],[9.23,6.44],[8.76,5.48],[8.5,4.77],[7.46,4.41],[7.08,4.46],[6.7,4.24],[5.9,4.26],[5.36,4.89],[5.03,5.61],[4.33,6.27],[3.57,6.26],[2.69,6.26]],
  ],
  CMR: [
    [[14.5,12.86],[14.89,12.22],[14.96,11.56],[14.92,10.89],[15.47,9.98],[14.91,9.99],[14.63,9.92],[14.17,10.02],[13.95,9.55],[14.54,8.97],[14.98,8.8],[15.12,8.38],[15.44,7.69],[15.28,7.42],[14.78,6.41],[14.54,6.23],[14.46,5.45],[14.56,5.03],[14.48,4.73],[14.95,4.21],[15.04,3.85],[15.41,3.34],[15.86,3.01],[15.91,2.56],[16.01,2.27],[15.94,1.73],[15.15,1.96],[14.34,2.23],[13.08,2.27],[12.95,2.32],[12.36,2.19],[11.75,2.33],[11.28,2.26],[9.65,2.28],[9.8,3.07],[9.4,3.73],[8.95,3.9],[8.74,4.35],[8.49,4.5],[8.5,4.77],[8.76,5.48],[9.23,6.44],[9.52,6.45],[10.12,7.04],[10.5,7.06],[11.06,6.64],[11.75,6.98],[11.84,7.4],[12.06,7.8],[12.22,8.31],[12.75,8.72],[12.96,9.42],[13.17,9.64],[13.31,10.16],[13.57,10.8],[14.42,11.57],[14.47,11.9],[14.58,12.09],[14.18,12.48],[14.21,12.8],[14.5,12.86]],
  ],
  CAF: [
    [[27.37,5.23],[27.04,5.13],[26.4,5.15],[25.65,5.26],[25.28,5.17],[25.13,4.93],[24.81,4.9],[24.41,5.11],[23.3,4.61],[22.84,4.71],[22.7,4.63],[22.41,4.03],[21.66,4.22],[20.93,4.32],[20.29,4.69],[19.47,5.03],[18.93,4.71],[18.54,4.2],[18.45,3.5],[17.81,3.56],[17.13,3.73],[16.54,3.2],[16.01,2.27],[15.91,2.56],[15.86,3.01],[15.41,3.34],[15.04,3.85],[14.95,4.21],[14.48,4.73],[14.56,5.03],[14.46,5.45],[14.54,6.23],[14.78,6.41],[15.28,7.42],[16.11,7.5],[16.29,7.75],[16.46,7.73],[16.71,7.51],[17.96,7.89],[18.39,8.28],[18.91,8.63],[18.81,8.98],[19.09,9.07],[20.06,9.01],[21,9.48],[21.72,10.57],[22.23,10.97],[22.86,11.14],[22.98,10.71],[23.55,10.09],[23.56,9.68],[23.39,9.27],[23.46,8.95],[23.81,8.67],[24.57,8.23],[25.11,7.83],[25.12,7.5],[25.8,6.98],[26.21,6.55],[26.47,5.95],[27.21,5.55],[27.37,5.23]],
  ],
  UGA: [
    [[33.9,-0.95],[31.87,-1.03],[30.77,-1.01],[30.42,-1.13],[29.82,-1.44],[29.58,-1.34],[29.59,-0.59],[29.82,-0.21],[29.88,0.6],[30.09,1.06],[30.47,1.58],[30.85,1.85],[31.17,2.2],[30.77,2.34],[30.83,3.51],[30.83,3.51],[31.25,3.78],[31.88,3.56],[32.69,3.79],[33.39,3.79],[34.01,4.25],[34.48,3.56],[34.6,3.05],[35.04,1.91],[34.67,1.18],[34.18,0.52],[33.89,0.11],[33.9,-0.95]],
  ],
  GRC: [
    [[26.29,35.3],[26.16,35],[24.72,34.92],[24.74,35.08],[23.51,35.28],[23.7,35.71],[24.25,35.37],[25.03,35.42],[25.77,35.35],[25.75,35.18],[26.29,35.3]],
    [[22.95,41.34],[23.69,41.31],[24.49,41.58],[25.2,41.23],[26.11,41.33],[26.12,41.83],[26.6,41.56],[26.29,40.94],[26.06,40.82],[25.45,40.85],[24.93,40.95],[23.71,40.69],[24.41,40.12],[23.9,39.96],[23.34,39.96],[22.81,40.48],[22.63,40.26],[22.85,39.66],[23.35,39.19],[22.97,38.97],[23.53,38.51],[24.03,38.22],[24.04,37.66],[23.12,37.92],[23.41,37.41],[22.77,37.31],[23.15,36.42],[22.49,36.41],[21.67,36.84],[21.3,37.64],[21.12,38.31],[20.73,38.77],[20.22,39.34],[20.15,39.62],[20.61,40.11],[20.67,40.44],[21,40.58],[21.02,40.84],[21.67,40.93],[22.06,41.15],[22.6,41.13],[22.76,41.3],[22.95,41.34]],
  ],
  TUR: [
    [[44.77,37.17],[44.29,37],[43.94,37.26],[42.78,37.39],[42.35,37.23],[41.21,37.07],[40.67,37.09],[39.52,36.72],[38.7,36.71],[38.17,36.9],[37.07,36.62],[36.74,36.82],[36.69,36.26],[36.42,36.04],[36.15,35.82],[35.78,36.27],[36.16,36.65],[35.55,36.57],[34.71,36.8],[34.03,36.22],[32.51,36.11],[31.7,36.64],[30.62,36.68],[30.39,36.26],[29.7,36.14],[28.73,36.68],[27.64,36.66],[27.05,37.65],[26.32,38.21],[26.8,38.99],[26.17,39.46],[27.28,40.42],[28.82,40.46],[29.24,41.22],[31.15,41.09],[32.35,41.74],[33.51,42.02],[35.17,42.04],[36.91,41.34],[38.35,40.95],[39.51,41.1],[40.37,41.01],[41.55,41.54],[42.62,41.58],[43.58,41.09],[43.75,40.74],[43.66,40.25],[44.4,40.01],[44.79,39.71],[44.11,39.43],[44.42,38.28],[44.23,37.97],[44.77,37.17],[44.77,37.17]],
    [[26.12,41.83],[27.14,42.14],[28,42.01],[28.12,41.62],[28.99,41.3],[28.81,41.05],[27.62,41],[27.19,40.69],[26.36,40.15],[26.04,40.62],[26.06,40.82],[26.29,40.94],[26.6,41.56],[26.12,41.83]],
  ],
  ESP: [
    [[-7.45,37.1],[-7.54,37.43],[-7.17,37.8],[-7.03,38.08],[-7.37,38.37],[-7.1,39.03],[-7.5,39.63],[-7.07,39.71],[-7.03,40.18],[-6.86,40.33],[-6.85,41.11],[-6.39,41.38],[-6.67,41.88],[-7.25,41.92],[-7.42,41.79],[-8.01,41.79],[-8.26,42.28],[-8.67,42.13],[-9.03,41.88],[-8.98,42.59],[-9.39,43.03],[-7.98,43.75],[-6.75,43.57],[-5.41,43.57],[-4.35,43.4],[-3.52,43.46],[-1.9,43.42],[-1.5,43.03],[0.34,42.58],[0.7,42.8],[1.83,42.34],[2.99,42.47],[3.04,41.89],[2.09,41.23],[0.81,41.01],[0.72,40.68],[0.11,40.12],[-0.28,39.31],[0.11,38.74],[-0.47,38.29],[-0.68,37.64],[-1.44,37.44],[-2.15,36.67],[-3.42,36.66],[-4.37,36.68],[-5,36.32],[-5.38,35.95],[-5.87,36.03],[-6.24,36.37],[-6.52,36.94],[-7.45,37.1]],
  ],
  PRT: [
    [[-9.03,41.88],[-8.67,42.13],[-8.26,42.28],[-8.01,41.79],[-7.42,41.79],[-7.25,41.92],[-6.67,41.88],[-6.39,41.38],[-6.85,41.11],[-6.86,40.33],[-7.03,40.18],[-7.07,39.71],[-7.5,39.63],[-7.1,39.03],[-7.37,38.37],[-7.03,38.08],[-7.17,37.8],[-7.54,37.43],[-7.45,37.1],[-7.86,36.84],[-8.38,36.98],[-8.9,36.87],[-8.75,37.65],[-8.84,38.27],[-9.29,38.36],[-9.53,38.74],[-9.45,39.39],[-9.05,39.76],[-8.98,40.16],[-8.77,40.76],[-8.79,41.18],[-8.99,41.54],[-9.03,41.88]],
  ],
  ITA: [
    [[10.44,46.89],[11.05,46.75],[11.16,46.94],[12.15,47.12],[12.38,46.77],[13.81,46.51],[13.7,46.02],[13.94,45.59],[13.14,45.74],[12.33,45.38],[12.38,44.89],[12.26,44.6],[12.59,44.09],[13.53,43.59],[14.03,42.76],[15.14,41.96],[15.93,41.96],[16.17,41.74],[15.89,41.54],[16.79,41.18],[17.52,40.88],[18.38,40.36],[18.48,40.17],[18.29,39.81],[17.74,40.28],[16.87,40.44],[16.45,39.8],[17.17,39.42],[17.05,38.9],[16.64,38.84],[16.1,37.99],[15.68,37.91],[15.69,38.21],[15.89,38.75],[16.11,38.96],[15.72,39.54],[15.41,40.05],[15,40.17],[14.7,40.6],[14.06,40.79],[13.63,41.19],[12.89,41.25],[12.11,41.7],[11.19,42.36],[10.51,42.93],[10.2,43.92],[9.7,44.04],[8.89,44.37],[8.43,44.23],[7.85,43.77],[7.44,43.69],[7.55,44.13],[7.01,44.25],[6.75,45.03],[7.1,45.33],[6.8,45.71],[6.84,45.99],[7.27,45.78],[7.76,45.82],[8.32,46.16],[8.49,46.01],[8.97,46.04],[9.18,46.44],[9.92,46.31],[10.36,46.48],[10.44,46.89]],
    [[14.76,38.14],[15.52,38.23],[15.16,37.44],[15.31,37.13],[15.1,36.62],[14.34,37],[13.83,37.1],[12.43,37.61],[12.57,38.13],[13.74,38.03],[14.76,38.14]],
    [[8.71,40.9],[9.21,41.21],[9.81,40.5],[9.67,39.18],[9.21,39.24],[8.81,38.91],[8.43,39.17],[8.39,40.38],[8.16,40.95],[8.71,40.9]],
  ],
  ARM: [
    [[46.51,38.77],[46.14,38.74],[45.74,39.32],[45.74,39.47],[45.3,39.47],[45,39.74],[44.79,39.71],[44.4,40.01],[43.66,40.25],[43.75,40.74],[43.58,41.09],[44.97,41.25],[45.18,40.99],[45.56,40.81],[45.36,40.56],[45.89,40.22],[45.61,39.9],[46.03,39.63],[46.48,39.46],[46.51,38.77]],
  ],
  AZE: [
    [[46.4,41.86],[46.69,41.83],[47.37,41.22],[47.82,41.15],[47.99,41.41],[48.58,41.81],[49.11,41.28],[49.62,40.57],[50.08,40.53],[50.39,40.26],[49.57,40.18],[49.4,39.4],[49.22,39.05],[48.86,38.82],[48.88,38.32],[48.63,38.27],[48.01,38.79],[48.36,39.29],[48.06,39.58],[47.69,39.51],[46.51,38.77],[46.48,39.46],[46.03,39.63],[45.61,39.9],[45.89,40.22],[45.36,40.56],[45.56,40.81],[45.18,40.99],[44.97,41.25],[45.22,41.41],[45.96,41.12],[46.5,41.06],[46.64,41.18],[46.15,41.72],[46.4,41.86]],
    [[46.14,38.74],[45.46,38.87],[44.95,39.34],[44.79,39.71],[45,39.74],[45.3,39.47],[45.74,39.47],[45.74,39.32],[46.14,38.74]],
  ],
  KAZ: [
    [[87.36,49.21],[86.6,48.55],[85.77,48.46],[85.72,47.45],[85.16,47],[83.18,47.33],[82.46,45.54],[81.95,45.32],[79.97,44.92],[80.87,43.18],[80.18,42.92],[80.26,42.35],[79.64,42.5],[79.14,42.86],[77.66,42.96],[76,42.99],[75.64,42.88],[74.21,43.3],[73.65,43.09],[73.49,42.5],[71.84,42.85],[71.19,42.7],[70.96,42.27],[70.39,42.08],[69.07,41.38],[68.63,40.67],[68.26,40.66],[67.99,41.14],[66.71,41.17],[66.51,41.99],[66.02,41.99],[66.1,43],[64.9,43.73],[63.19,43.65],[62.01,43.5],[61.06,44.41],[60.24,44.78],[58.69,45.5],[58.5,45.59],[55.93,45],[55.97,41.31],[55.46,41.26],[54.76,42.04],[54.08,42.32],[52.94,42.12],[52.5,41.78],[52.45,42.03],[52.69,42.44],[52.5,42.79],[51.34,43.13],[50.89,44.03],[50.34,44.28],[50.31,44.61],[51.28,44.51],[51.32,45.25],[52.17,45.41],[53.04,45.26],[53.22,46.23],[53.04,46.85],[52.04,46.8],[51.19,47.05],[50.03,46.61],[49.1,46.4],[48.59,46.56],[48.69,47.08],[48.06,47.74],[47.32,47.72],[46.47,48.39],[47.04,49.15],[46.75,49.36],[47.55,50.45],[48.58,49.87],[48.7,50.61],[50.77,51.69],[52.33,51.72],[54.53,51.03],[55.72,50.62],[56.78,51.04],[58.36,51.06],[59.64,50.55],[59.93,50.84],[61.34,50.8],[61.59,51.27],[59.97,51.96],[60.93,52.45],[60.74,52.72],[61.7,52.98],[60.98,53.66],[61.44,54.01],[65.18,54.35],[65.67,54.6],[68.17,54.97],[69.07,55.39],[70.87,55.17],[71.18,54.13],[72.22,54.38],[73.51,54.04],[73.43,53.49],[74.38,53.55],[76.89,54.49],[76.53,54.18],[77.8,53.4],[80.04,50.86],[80.57,51.39],[81.95,50.81],[83.38,51.07],[83.94,50.89],[84.42,50.31],[85.12,50.12],[85.54,49.69],[86.83,49.83],[87.36,49.21]],
  ],
  UZB: [
    [[55.97,41.31],[55.93,45],[58.5,45.59],[58.69,45.5],[60.24,44.78],[61.06,44.41],[62.01,43.5],[63.19,43.65],[64.9,43.73],[66.1,43],[66.02,41.99],[66.51,41.99],[66.71,41.17],[67.99,41.14],[68.26,40.66],[68.63,40.67],[69.07,41.38],[70.39,42.08],[70.96,42.27],[71.26,42.17],[70.42,41.52],[71.16,41.14],[71.87,41.39],[73.06,40.87],[71.77,40.15],[71.01,40.24],[70.6,40.22],[70.46,40.5],[70.67,40.96],[69.33,40.73],[69.01,40.09],[68.54,39.53],[67.7,39.58],[67.44,39.14],[68.18,38.9],[68.39,38.16],[67.83,37.14],[67.08,37.36],[66.52,37.36],[66.55,37.97],[65.22,38.4],[64.17,38.89],[63.52,39.36],[62.37,40.05],[61.88,41.08],[61.55,41.27],[60.47,41.22],[60.08,41.43],[59.98,42.22],[58.63,42.75],[57.79,42.17],[56.93,41.83],[57.1,41.32],[55.97,41.31]],
  ],
  BTN: [
    [[91.7,27.77],[92.1,27.45],[92.03,26.84],[91.22,26.81],[90.37,26.88],[89.74,26.72],[88.84,27.1],[88.81,27.3],[89.48,28.04],[90.02,28.3],[90.73,28.06],[91.26,28.04],[91.7,27.77]],
  ],
  FRA: [
    [[6.19,49.46],[6.66,49.2],[8.1,49.02],[7.59,48.33],[7.47,47.62],[7.19,47.45],[6.74,47.54],[6.77,47.29],[6.04,46.73],[6.02,46.27],[6.5,46.43],[6.84,45.99],[6.8,45.71],[7.1,45.33],[6.75,45.03],[7.01,44.25],[7.55,44.13],[7.44,43.69],[6.53,43.13],[4.56,43.4],[3.1,43.08],[2.99,42.47],[1.83,42.34],[0.7,42.8],[0.34,42.58],[-1.5,43.03],[-1.9,43.42],[-1.38,44.02],[-1.19,46.01],[-2.23,47.06],[-2.96,47.57],[-4.49,47.95],[-4.59,48.68],[-3.3,48.9],[-1.62,48.64],[-1.93,49.78],[-0.99,49.35],[1.34,50.13],[1.64,50.95],[2.51,51.15],[2.66,50.8],[3.12,50.78],[3.59,50.38],[4.29,49.91],[4.8,49.99],[5.67,49.53],[5.9,49.44],[6.19,49.46]],
    [[8.75,42.63],[9.39,43.01],[9.56,42.15],[9.23,41.38],[8.78,41.58],[8.54,42.26],[8.75,42.63]],
  ],
  GEO: [
    [[39.96,43.43],[40.08,43.55],[40.92,43.38],[42.39,43.22],[43.76,42.74],[43.93,42.55],[44.54,42.71],[45.47,42.5],[45.78,42.09],[46.4,41.86],[46.15,41.72],[46.64,41.18],[46.5,41.06],[45.96,41.12],[45.22,41.41],[44.97,41.25],[43.58,41.09],[42.62,41.58],[41.55,41.54],[41.7,41.96],[41.45,42.65],[40.88,43.01],[40.32,43.13],[39.96,43.43]],
  ],
  RUS: [
    [[49.1,46.4],[48.65,45.81],[47.68,45.64],[46.68,44.61],[47.59,43.66],[47.49,42.99],[48.58,41.81],[48.58,41.81],[47.99,41.41],[47.82,41.15],[47.37,41.22],[46.69,41.83],[46.4,41.86],[45.78,42.09],[45.47,42.5],[44.54,42.71],[43.93,42.55],[43.76,42.74],[42.39,43.22],[40.92,43.38],[40.08,43.55],[39.96,43.43],[38.68,44.28],[37.54,44.66],[36.68,45.24],[37.4,45.4],[38.23,46.24],[37.67,46.64],[39.15,47.04],[39.12,47.26],[38.22,47.1],[38.26,47.55],[38.77,47.83],[39.74,47.9],[39.9,48.23],[39.67,48.78],[40.08,49.31],[40.07,49.6],[38.59,49.93],[38.01,49.92],[37.39,50.38],[36.63,50.23],[35.36,50.58],[35.38,50.77],[35.02,51.21],[34.22,51.26],[34.14,51.57],[34.39,51.77],[33.75,52.34],[32.72,52.24],[32.41,52.29],[32.16,52.06],[31.79,52.1],[31.79,52.1],[31.54,52.74],[31.31,53.07],[31.5,53.17],[32.3,53.13],[32.69,53.35],[32.41,53.62],[31.73,53.79],[31.79,53.97],[31.38,54.16],[30.76,54.81],[30.97,55.08],[30.87,55.55],[29.9,55.79],[29.37,55.67],[29.23,55.92],[28.18,56.17],[27.86,56.76],[27.77,57.24],[27.29,57.47],[27.72,57.79],[27.42,58.72],[28.13,59.3],[27.98,59.48],[27.98,59.48],[29.12,60.03],[28.07,60.5],[28.07,60.5],[30.21,61.78],[31.14,62.36],[31.52,62.87],[30.04,63.55],[30.44,64.2],[29.54,64.95],[30.22,65.81],[29.05,66.94],[29.98,67.7],[28.45,68.36],[28.59,69.06],[29.4,69.16],[31.1,69.56],[31.1,69.56],[32.13,69.91],[33.78,69.3],[36.51,69.06],[40.29,67.93],[41.06,67.46],[41.13,66.79],[40.02,66.27],[38.38,66],[33.92,66.76],[33.18,66.63],[34.81,65.9],[34.88,65.44],[34.94,64.41],[36.23,64.11],[37.01,63.85],[37.14,64.33],[36.54,64.76],[37.18,65.14],[39.59,64.52],[40.44,64.76],[39.76,65.5],[42.09,66.48],[43.02,66.42],[43.95,66.07],[44.53,66.76],[43.7,67.35],[44.19,67.95],[43.45,68.57],[46.25,68.25],[46.82,67.69],[45.56,67.57],[45.56,67.01],[46.35,66.67],[47.89,66.88],[48.14,67.52],[50.23,68],[53.72,68.86],[54.47,68.81],[53.49,68.2],[54.73,68.1],[55.44,68.44],[57.32,68.47],[58.8,68.88],[59.94,68.28],[61.08,68.94],[60.03,69.52],[60.55,69.85],[63.5,69.55],[64.89,69.23],[68.51,68.09],[69.18,68.62],[68.16,69.14],[68.14,69.36],[66.93,69.45],[67.26,69.93],[66.72,70.71],[66.69,71.03],[68.54,71.93],[69.2,72.84],[69.94,73.04],[72.59,72.78],[72.8,72.22],[71.85,71.41],[72.47,71.09],[72.79,70.39],[72.56,69.02],[73.67,68.41],[73.24,67.74],[71.28,66.32],[72.42,66.17],[72.82,66.53],[73.92,66.79],[74.19,67.28],[75.05,67.76],[74.47,68.33],[74.94,68.99],[73.84,69.07],[73.6,69.63],[74.4,70.63],[73.1,71.45],[74.89,72.12],[74.66,72.83],[75.16,72.85],[75.68,72.3],[75.29,71.34],[76.36,71.15],[75.9,71.87],[77.58,72.27],[79.65,72.32],[81.5,71.75],[80.61,72.58],[80.51,73.65],[82.25,73.85],[84.66,73.81],[86.82,73.94],[86.01,74.46],[87.17,75.12],[88.32,75.14],[90.26,75.64],[92.9,75.77],[93.23,76.05],[95.86,76.14],[96.68,75.92],[98.92,76.45],[100.76,76.43],[101.04,76.86],[101.99,77.29],[104.35,77.7],[106.07,77.37],[104.7,77.13],[106.97,76.97],[107.24,76.48],[108.15,76.72],[111.08,76.71],[113.33,76.22],[114.13,75.85],[113.89,75.33],[112.78,75.03],[110.15,74.48],[109.4,74.18],[110.64,74.04],[112.12,73.79],[113.02,73.98],[113.53,73.34],[113.97,73.59],[115.57,73.75],[118.78,73.59],[119.02,73.12],[123.2,72.97],[123.26,73.74],[125.38,73.56],[126.98,73.57],[128.59,73.04],[129.05,72.4],[128.46,71.98],[129.72,71.19],[131.29,70.79],[132.25,71.84],[133.86,71.39],[135.56,71.66],[137.5,71.35],[138.23,71.63],[139.87,71.49],[139.15,72.42],[140.47,72.85],[149.5,72.2],[150.35,71.61],[152.97,70.84],[157.01,71.03],[159,70.87],[159.83,70.45],[159.71,69.72],[160.94,69.44],[162.28,69.64],[164.05,69.67],[165.94,69.47],[167.84,69.58],[169.58,68.69],[170.82,69.01],[170.01,69.65],[170.45,70.1],[173.64,69.82],[175.72,69.88],[178.6,69.4],[180,68.96],[180,64.98],[179.99,64.97],[178.71,64.53],[177.41,64.61],[178.31,64.08],[178.91,63.25],[179.37,62.98],[179.49,62.57],[179.23,62.3],[177.36,62.52],[174.57,61.77],[173.68,61.65],[172.15,60.95],[170.7,60.34],[170.33,59.88],[168.9,60.57],[166.29,59.79],[165.84,60.16],[164.88,59.73],[163.54,59.87],[163.22,59.21],[162.02,58.24],[162.05,57.84],[163.19,57.62],[163.06,56.16],[162.13,56.12],[161.7,55.29],[162.12,54.86],[160.37,54.34],[160.02,53.2],[158.53,52.96],[158.23,51.94],[156.79,51.01],[156.42,51.7],[155.99,53.16],[155.43,55.38],[155.91,56.77],[156.76,57.36],[156.81,57.83],[158.36,58.06],[160.15,59.31],[161.87,60.34],[163.67,61.14],[164.47,62.55],[163.26,62.47],[162.66,61.64],[160.12,60.54],[159.3,61.77],[156.72,61.43],[154.22,59.76],[155.04,59.14],[152.81,58.88],[151.27,58.78],[151.34,59.5],[149.78,59.66],[148.54,59.16],[145.49,59.34],[142.2,59.04],[138.96,57.09],[135.13,54.73],[136.7,54.6],[137.19,53.98],[138.16,53.76],[138.8,54.25],[139.9,54.19],[141.35,53.09],[141.38,52.24],[140.6,51.24],[140.51,50.05],[140.06,48.45],[138.55,47],[138.22,46.31],[136.86,45.14],[135.52,43.99],[134.87,43.4],[133.54,42.81],[132.91,42.8],[132.28,43.28],[130.94,42.55],[130.78,42.22],[130.78,42.22],[130.78,42.22],[130.78,42.22],[130.64,42.4],[130.64,42.4],[130.63,42.9],[131.14,42.93],[131.29,44.11],[131.03,44.97],[131.88,45.32],[133.1,45.14],[133.77,46.12],[134.11,47.21],[134.5,47.58],[135.03,48.48],[133.37,48.18],[132.51,47.79],[130.99,47.79],[130.58,48.73],[129.4,49.44],[127.66,49.76],[127.29,50.74],[126.94,51.35],[126.56,51.78],[125.95,52.79],[125.07,53.16],[123.57,53.46],[122.25,53.43],[121,53.25],[120.18,52.75],[120.73,52.52],[120.74,51.96],[120.18,51.64],[119.28,50.58],[119.29,50.14],[117.88,49.51],[116.68,49.89],[115.49,49.81],[114.96,50.14],[114.36,50.25],[112.9,49.54],[111.58,49.38],[110.66,49.13],[109.4,49.29],[108.48,49.28],[107.87,49.79],[106.89,50.27],[105.89,50.41],[104.62,50.28],[103.68,50.09],[102.26,50.51],[102.07,51.26],[100.89,51.52],[99.98,51.63],[98.86,52.05],[97.83,51.01],[98.23,50.42],[97.26,49.73],[95.81,49.98],[94.82,50.01],[94.15,50.48],[93.1,50.5],[92.23,50.8],[90.71,50.33],[88.81,49.47],[87.75,49.3],[87.36,49.21],[86.83,49.83],[85.54,49.69],[85.12,50.12],[84.42,50.31],[83.94,50.89],[83.38,51.07],[81.95,50.81],[80.57,51.39],[80.04,50.86],[77.8,53.4],[76.53,54.18],[76.89,54.49],[74.38,53.55],[73.43,53.49],[73.51,54.04],[72.22,54.38],[71.18,54.13],[70.87,55.17],[69.07,55.39],[68.17,54.97],[65.67,54.6],[65.18,54.35],[61.44,54.01],[60.98,53.66],[61.7,52.98],[60.74,52.72],[60.93,52.45],[59.97,51.96],[61.59,51.27],[61.34,50.8],[59.93,50.84],[59.64,50.55],[58.36,51.06],[56.78,51.04],[55.72,50.62],[54.53,51.03],[52.33,51.72],[50.77,51.69],[48.7,50.61],[48.58,49.87],[47.55,50.45],[46.75,49.36],[47.04,49.15],[46.47,48.39],[47.32,47.72],[48.06,47.74],[48.69,47.08],[48.59,46.56],[49.1,46.4]],
    [[33.44,45.97],[33.7,46.22],[34.41,46.01],[34.73,45.97],[34.86,45.77],[35.01,45.74],[35.02,45.65],[35.51,45.41],[36.53,45.47],[36.33,45.11],[35.24,44.94],[33.88,44.36],[33.33,44.56],[33.55,45.03],[32.45,45.33],[32.63,45.52],[33.59,45.85],[33.44,45.97]],
  ],
  SAU: [[[34.96,29.36],[36.07,29.2],[36.5,29.51],[36.74,29.87],[37.5,30],[37.67,30.34],[38,30.51],[37,31.51],[39,32.01],[39.2,32.16],[40.4,31.89],[41.89,31.19],[44.71,29.18],[46.57,29.1],[47.46,29],[47.71,28.53],[48.42,28.55],[48.81,27.69],[49.3,27.46],[49.47,27.11],[50.15,26.69],[50.21,26.28],[50.11,25.94],[50.24,25.61],[50.53,25.33],[50.66,25],[50.81,24.75],[51.11,24.56],[51.39,24.63],[51.58,24.25],[51.62,24.01],[52,23],[55.01,22.5],[55.21,22.71],[55.67,22],[55,20],[52,19],[49.12,18.62],[48.18,18.17],[47.47,17.12],[47,16.95],[46.75,17.28],[46.37,17.23],[45.4,17.33],[45.22,17.43],[44.06,17.41],[43.79,17.32],[43.38,17.58],[43.12,17.09],[43.22,16.67],[42.78,16.35],[42.65,16.77],[42.35,17.08],[42.27,17.47],[41.75,17.83],[41.22,18.67],[40.94,19.49],[40.25,20.17],[39.8,20.34],[39.14,21.29],[39.02,21.99],[39.07,22.58],[38.49,23.69],[38.02,24.08],[37.48,24.29],[37.15,24.86],[37.21,25.08],[36.93,25.6],[36.64,25.83],[36.25,26.57],[35.64,27.38],[35.13,28.06],[34.63,28.06],[34.79,28.61],[34.83,28.96],[34.96,29.36]]],
  ARE: [[[51.58,24.25],[51.76,24.29],[51.79,24.02],[52.58,24.18],[53.4,24.15],[54.01,24.12],[54.69,24.8],[55.44,25.44],[56.07,26.06],[56.26,25.71],[56.4,24.92],[55.89,24.92],[55.8,24.27],[55.98,24.13],[55.53,23.93],[55.53,23.52],[55.23,23.11],[55.21,22.71],[55.01,22.5],[52,23],[51.62,24.01],[51.58,24.25]]],
  QAT: [[[50.81,24.75],[50.74,25.48],[51.01,26.01],[51.29,26.11],[51.59,25.8],[51.61,25.22],[51.39,24.63],[51.11,24.56],[50.81,24.75]]],
  OMN: [[[55.21,22.71],[55.23,23.11],[55.53,23.52],[55.53,23.93],[55.98,24.13],[55.8,24.27],[55.89,24.92],[56.4,24.92],[56.85,24.24],[57.4,23.88],[58.14,23.75],[58.73,23.57],[59.18,22.99],[59.45,22.66],[59.81,22.53],[59.81,22.31],[59.44,21.71],[59.28,21.43],[58.86,21.11],[58.49,20.43],[58.03,20.48],[57.83,20.24],[57.67,19.74],[57.79,19.07],[57.69,18.94],[57.23,18.95],[56.61,18.57],[56.51,18.09],[56.28,17.88],[55.66,17.88],[55.27,17.63],[55.27,17.23],[54.79,16.95],[54.24,17.04],[53.57,16.71],[53.11,16.65],[52.78,17.35],[52,19],[55,20],[55.67,22],[55.21,22.71]],[[56.26,25.71],[56.07,26.06],[56.36,26.4],[56.49,26.31],[56.39,25.9],[56.26,25.71]]],
  YEM: [[[52,19],[52.78,17.35],[53.11,16.65],[52.39,16.38],[52.19,15.94],[52.17,15.6],[51.17,15.18],[49.57,14.71],[48.68,14],[48.24,13.95],[47.94,14.01],[47.35,13.59],[46.72,13.4],[45.88,13.35],[45.63,13.29],[45.41,13.03],[45.14,12.95],[44.99,12.7],[44.49,12.72],[44.18,12.59],[43.48,12.64],[43.22,13.22],[43.25,13.77],[43.09,14.06],[42.89,14.8],[42.6,15.21],[42.81,15.26],[42.7,15.72],[42.82,15.91],[42.78,16.35],[43.22,16.67],[43.12,17.09],[43.38,17.58],[43.79,17.32],[44.06,17.41],[45.22,17.43],[45.4,17.33],[46.37,17.23],[46.75,17.28],[47,16.95],[47.47,17.12],[48.18,18.17],[49.12,18.62],[52,19]]],
  KWT: [[[47.97,29.98],[48.18,29.53],[48.09,29.31],[48.42,28.55],[47.71,28.53],[47.46,29],[46.57,29.1],[47.3,30.06],[47.97,29.98]]],
  IRQ: [[[39.2,32.16],[38.79,33.38],[41.01,34.42],[41.38,35.63],[41.29,36.36],[41.84,36.61],[42.35,37.23],[42.78,37.39],[43.94,37.26],[44.29,37],[44.77,37.17],[45.42,35.98],[46.08,35.68],[46.15,35.09],[45.65,34.75],[45.42,33.97],[46.11,33.02],[47.33,32.47],[47.85,31.71],[47.69,30.98],[48,30.99],[48.01,30.45],[48.57,29.93],[47.97,29.98],[47.3,30.06],[46.57,29.1],[44.71,29.18],[41.89,31.19],[40.4,31.89],[39.2,32.16]]],
  IRN: [[[48.57,29.93],[48.01,30.45],[48,30.99],[47.69,30.98],[47.85,31.71],[47.33,32.47],[46.11,33.02],[45.42,33.97],[45.65,34.75],[46.15,35.09],[46.08,35.68],[45.42,35.98],[44.77,37.17],[44.77,37.17],[44.23,37.97],[44.42,38.28],[44.11,39.43],[44.79,39.71],[44.95,39.34],[45.46,38.87],[46.14,38.74],[46.51,38.77],[47.69,39.51],[48.06,39.58],[48.36,39.29],[48.01,38.79],[48.63,38.27],[48.88,38.32],[49.2,37.58],[50.15,37.37],[50.84,36.87],[52.26,36.7],[53.83,36.97],[53.92,37.2],[54.8,37.39],[55.51,37.96],[56.18,37.94],[56.62,38.12],[57.33,38.03],[58.44,37.52],[59.23,37.41],[60.38,36.53],[61.12,36.49],[61.21,35.65],[60.8,34.4],[60.53,33.68],[60.96,33.53],[60.54,32.98],[60.86,32.18],[60.94,31.55],[61.7,31.38],[61.78,30.74],[60.87,29.83],[61.37,29.3],[61.77,28.7],[62.73,28.26],[62.76,27.38],[63.23,27.22],[63.32,26.76],[61.87,26.24],[61.5,25.08],[59.62,25.38],[58.53,25.61],[57.4,25.74],[56.97,26.97],[56.49,27.14],[55.72,26.96],[54.72,26.48],[53.49,26.81],[52.48,27.58],[51.52,27.87],[50.85,28.81],[50.12,30.15],[49.58,29.99],[48.94,30.32],[48.57,29.93]]],
  JOR: [[[35.55,32.39],[35.72,32.71],[36.83,32.31],[38.79,33.38],[39.2,32.16],[39,32.01],[37,31.51],[38,30.51],[37.67,30.34],[37.5,30],[36.74,29.87],[36.5,29.51],[36.07,29.2],[34.96,29.36],[34.92,29.5],[35.42,31.1],[35.4,31.49],[35.55,31.78],[35.55,32.39]]],
  KOR: [[[126.17,37.75],[126.24,37.84],[126.68,37.8],[127.07,38.26],[127.78,38.3],[128.21,38.37],[128.35,38.61],[129.21,37.43],[129.46,36.78],[129.47,35.63],[129.09,35.08],[128.19,34.89],[127.39,34.48],[126.49,34.39],[126.37,34.93],[126.56,35.68],[126.12,36.73],[126.86,36.89],[126.17,37.75]]],
};
const gulfBounds={west:33,east:61,south:15,north:35};
// Internal boundaries and label positions based on Natural Earth data, via Highsoft's Saudi Arabia map collection.
const saudiProvinceBorders=[
  [[39,28.168],[39.058,28.13],[39.38,28.062],[39.472,28.024],[39.787,27.796],[39.921,27.361],[40.166,27.187],[40.157,27.125],[40.001,26.991],[39.817,26.657]],
  [[39.817,26.657],[39.719,26.73],[39.305,26.671],[39.115,26.688],[38.995,26.771],[38.81,26.848],[38.729,26.917],[38.729,26.843],[38.492,26.874],[38.343,26.788],[38.206,27.018],[37.941,27.095],[37.817,27.339],[37.732,27.392],[37.545,27.303],[37.406,27.312],[37.197,27.374],[36.94,27.266],[36.824,27.242],[36.783,27.183],[36.917,27.18],[36.984,27.121],[36.98,26.842],[37.053,26.674],[37.255,26.593],[37.252,26.509],[37.166,26.335],[37.271,26.078],[37.367,26.113],[37.546,26.02],[37.625,25.885],[37.803,25.72],[37.878,25.501],[37.988,25.485],[38.024,25.429],[37.989,25.202],[38,24.872],[37.944,24.797],[37.735,24.777],[37.638,24.689],[37.431,24.658],[37.383,24.539]],
  [[34.844,28.884],[34.997,28.89],[35.221,28.861],[35.374,28.929],[35.579,28.964],[35.855,28.983],[36.051,28.942],[36.152,28.879],[36.41,28.584],[36.506,28.562],[36.854,28.645],[36.991,28.637],[37.227,28.577],[37.45,28.585],[37.546,28.754],[37.716,28.867],[37.772,28.807],[37.773,28.5],[37.844,28.363],[37.957,28.291],[38.129,28.247],[38.363,28.229],[38.457,28.258],[38.596,28.227],[38.661,28.14],[38.904,28.208],[39,28.168]],
  [[41.77,18.314],[41.922,18.313],[41.927,18.065],[42.075,18.046],[42.166,17.923],[42.368,17.905],[42.628,17.66],[42.691,17.702],[42.737,17.867],[42.789,17.944],[42.926,17.993],[42.962,17.868],[43.144,17.666],[43.222,17.64],[43.342,17.483]],
  [[41.598,18.121],[41.641,18.197],[41.77,18.314]],
  [[43.638,17.439],[43.666,17.571],[43.643,17.684],[43.676,17.998],[43.638,18.17],[43.694,18.291],[43.967,18.544],[44.061,18.692],[44.332,18.817],[44.395,18.925],[44.359,19.168],[44.415,19.275],[44.506,19.332],[44.517,19.513]],
  [[44.517,19.513],[44.795,19.348],[45.014,19.274],[45.273,19.258],[47.616,19.496],[47.745,19.531]],
  [[47.745,19.531],[47.429,17.094],[47.429,17.093]],
  [[44.517,19.513],[44.107,19.867],[43.937,20.107],[43.969,20.334],[44.062,20.539],[43.813,20.853],[43.667,20.976]],
  [[43.667,20.976],[43.406,21.34],[43.388,21.423],[43.435,21.612],[43.424,21.778],[43.507,21.976],[43.458,22.31],[43.487,22.498],[43.311,22.555],[43.149,22.523],[43.015,22.567],[42.987,22.654],[43.011,22.817],[42.916,22.901],[42.497,22.923],[42.352,23.001],[42.224,23.285],[42.107,23.662],[41.979,23.792],[41.986,23.95]],
  [[41.986,23.95],[42.001,24.405],[42.097,24.612]],
  [[42.097,24.612],[42.181,24.741],[42.29,24.782],[42.511,24.701],[42.692,24.685],[42.885,24.705],[43.01,24.682],[43.134,24.778],[43.088,24.91],[43.204,25.08],[43.346,25.191],[43.68,25.263],[43.87,25.386],[43.989,25.548],[44.13,25.587],[44.343,25.562],[44.712,25.579],[44.727,25.756],[44.668,25.891],[44.675,26.001],[44.375,26.405],[44.392,26.648],[44.524,26.716],[44.679,26.886],[44.821,26.954],[44.815,27.099],[44.628,27.223]],
  [[44.628,27.223],[44.624,27.363],[44.741,27.501],[44.798,27.521]],
  [[44.798,27.521],[44.902,27.459],[44.991,27.533]],
  [[44.991,27.533],[45.158,27.391],[45.245,27.232],[45.529,27.086],[45.672,27.064],[45.87,26.888],[45.976,26.844],[46.142,26.84],[46.294,26.787],[46.54,26.627],[46.851,26.611],[47.084,26.399],[47.404,26.282],[47.464,26.175],[47.487,24.834],[47.534,24.734],[47.889,24.503],[48.141,24.27],[48.29,23.999],[48.299,23.656],[48.015,21.5],[47.745,19.531]],
  [[41.986,23.95],[41.792,23.964],[41.737,23.924],[41.765,23.731],[41.668,23.602],[41.361,23.464],[41.281,23.358],[41.431,23.271],[41.401,23.173],[41.284,23.133],[41.088,22.965],[40.802,22.757],[40.664,22.587],[40.41,22.617],[40.214,22.492],[40.1,22.501],[40.051,22.735],[39.898,22.804],[39.943,22.981],[39.912,23.146],[39.776,23.143],[39.487,23.068],[39.433,23.17],[39.206,23.167],[38.899,23.449],[38.644,23.419]],
  [[39.817,26.657],[39.841,26.547],[39.791,26.363],[39.925,26.347],[39.961,26.288],[39.905,25.954],[39.957,25.689],[39.947,25.421],[39.993,25.338],[40.115,25.316],[40.362,25.396],[40.628,25.419],[40.76,25.541],[40.872,25.592],[41.045,25.598],[41.41,25.537]],
  [[41.41,25.537],[41.61,25.485],[41.657,25.407],[41.637,25.148],[41.713,25.047],[41.874,24.999],[41.96,24.744],[42.097,24.612]],
  [[44.628,27.223],[44.508,27.093],[44.435,27.07],[44.197,27.118],[43.998,27.278],[43.892,27.329],[43.798,27.305],[43.417,27.131],[43.259,27.005],[43.147,26.859],[42.917,26.77],[42.534,26.511],[42.332,26.261],[42.214,26.25],[42.142,26.143],[42.154,25.959],[41.958,25.973],[41.901,25.849],[41.949,25.726],[41.743,25.674],[41.41,25.537]],
  [[39,28.168],[39.156,28.302],[39.535,28.461],[39.709,28.505],[40.08,28.69],[40.459,28.827],[40.544,28.816]],
  [[40.544,28.816],[40.739,28.76],[41.271,28.868],[41.418,28.87],[41.659,28.8],[42.002,28.831],[42.343,28.761],[42.434,28.715],[42.619,28.546],[42.738,28.527],[42.969,28.598],[43.03,28.433],[43.087,28.389],[43.303,28.38],[43.496,28.318],[43.715,28.416],[43.782,28.371],[43.951,28.101],[44.036,27.903],[44.182,27.8],[44.491,27.757],[44.593,27.71],[44.798,27.521]],
  [[40.544,28.816],[40.717,29],[40.742,29.333],[40.812,29.438],[40.92,29.51],[41.755,29.965],[41.884,30.062],[41.879,30.14],[41.681,30.282],[41.588,30.438],[41.464,30.531],[41.21,30.55],[40.95,30.712],[40.176,30.737],[40.022,30.777],[39.868,30.868],[39.193,30.958],[39.06,30.96],[38.751,30.921],[38.305,30.883],[38.129,30.949],[38.05,31.077],[37.876,31.232],[37.865,31.372],[37.987,31.753]],
  [[46.428,29.077],[45.941,28.906],[45.801,28.838],[45.565,28.602],[45.212,28.016],[44.995,27.772],[44.939,27.62],[44.991,27.533]],
  [[42.033,20.626],[41.985,20.471],[42.03,20.372],[41.983,20.276],[41.844,20.178],[41.799,20.004],[41.698,19.796]],
  [[41.698,19.796],[41.504,19.768],[41.457,19.703],[41.348,19.398],[41.289,19.367],[41.171,19.397],[40.969,19.58],[40.946,19.809],[40.959,19.912],[40.917,20],[40.805,20.047],[40.914,20.194],[41.115,20.245],[41.25,20.469],[41.229,20.637],[41.25,20.72],[41.332,20.763],[41.423,20.708],[41.528,20.572],[41.773,20.61],[41.909,20.675],[42.033,20.626]],
  [[42.033,20.626],[42.153,20.399],[42.231,20.346],[42.38,20.408],[42.635,20.624],[42.952,20.811],[43.221,20.865],[43.404,20.851],[43.667,20.976]],
  [[41.77,18.314],[41.803,18.525],[41.735,18.722],[41.667,18.776],[41.471,18.785],[41.383,18.921],[41.391,19.153],[41.589,19.221],[41.833,19.245],[41.89,19.384],[41.834,19.57],[41.858,19.762],[41.805,19.813],[41.698,19.796]],
];
const saudiProvinceLabels=[
  ["타부크","Tabuk",27.927,37.089],
  ["지잔","Jizan",17.466,42.753],
  ["나즈란","Najran",18.258,45.842],
  ["리야드주","Riyadh Region",23.148,45.392],
  ["메디나주","Madinah Region",24.539,39.887],
  ["하일","Ha'il",27.183,41.407],
  ["알카심","Al Qassim",25.974,43.109],
  ["북부국경주","Northern Borders",29.127,43.233],
  ["알자우프","Al Jawf",29.538,38.903],
  ["동부주","Eastern Province",22.177,50.421],
  ["알바하","Al Bahah",20.136,41.385],
  ["아시르","Asir",19.201,42.915],
  ["메카주","Makkah Region",21.555,41.094],
];
// Reference cities are independent of the scheduled sites and their numbered pins.
const gulfReferenceCities=[
  ["쿠웨이트시티","Kuwait City",29.37,47.98,"above"],
  ["마나마","Manama",26.22,50.58,"right"],
  ["도하","Doha",25.29,51.53,"below"],
  ["두바이","Dubai",25.08,55.31,"above"],
  ["라스알카이마","Ras Al Khaimah",25.79,55.94,"right",true],
  ["무스카트","Muscat",23.58,58.41,"above"],
  ["살랄라","Salalah",17.02,54.09,"below",true],
  ["메디나","Medina",24.47,39.61,"above"],
  ["메카","Mecca",21.43,39.83,"below"],
  ["아브하","Abha",18.22,42.51,"right",true]
];
const regionalBounds={west:-14,east:98,south:-2,north:53};
const regionalLabels=[
  ["스페인","Spain",40,-4,"secondary"],["프랑스","France",47,2,"secondary"],["이탈리아","Italy",42,13,"secondary"],
  ["우크라이나","Ukraine",49,31],["튀르키예","Türkiye",39,35],["이라크","Iraq",33,43,"secondary"],
  ["이란","Iran",33,54],["사우디아라비아","Saudi Arabia",28.5,43.4],["오만","Oman",19.6,57,"secondary"],
  ["예멘","Yemen",15.6,47,"secondary"],["UAE","UAE",21.7,54.7],
  ["모로코","Morocco",31,-6,"secondary"],["알제리","Algeria",28,2],["리비아","Libya",26,17],["이집트","Egypt",26,29],
  ["말리","Mali",17,-3,"secondary"],["니제르","Niger",17,9,"secondary"],["차드","Chad",16,18,"secondary"],
  ["수단","Sudan",16,30],["에티오피아","Ethiopia",8.5,40,"secondary"],["소말리아","Somalia",6,47,"secondary"],
  ["카자흐스탄","Kazakhstan",48.7,67],["우즈베키스탄","Uzbekistan",42,62,"secondary"],["아프가니스탄","Afghanistan",34,66],
  ["파키스탄","Pakistan",29,68],["인도","India",22,79],["네팔","Nepal",28.5,84,"secondary"],["미얀마","Myanmar",20,96,"secondary"],
  ["지중해","Mediterranean Sea",34,15,"water secondary"],["홍해","Red Sea",21,37,"water secondary"],
  ["아라비아해","Arabian Sea",12,63,"water"],["벵골만","Bay of Bengal",12,88,"water secondary"]
];
let fieldMapPerson="";
let fieldMapMode="week",fieldMapRange,fieldMapAnchor="";
let fieldMapScale="regional";
let fieldMapSample=false,fieldMapSavedFilters;
let fieldMapSource=(state.fieldReports||[]).length?'reported':cloudMode?'scheduled':'example';
const worldExampleEngineers=[
  {id:'example-sangwon',nameKo:'Sangwon',nameEn:'Sangwon'},
  {id:'example-khalid',nameKo:'칼리드 알 오타이비',nameEn:'Khalid Al Otaibi'},
  {id:'example-ahmed',nameKo:'아흐메드 알 만수리',nameEn:'Ahmed Al Mansoori'},
  {id:'example-yousef',nameKo:'유세프 알 쿠와리',nameEn:'Yousef Al Kuwari'},
  {id:'example-lukas',nameKo:'루카스 베버',nameEn:'Lukas Weber'},
  {id:'example-sophie',nameKo:'소피 더프리스',nameEn:'Sophie de Vries'},
  {id:'example-marco',nameKo:'마르코 로시',nameEn:'Marco Rossi'},
  {id:'example-james',nameKo:'제임스 카터',nameEn:'James Carter'},
  {id:'example-emily',nameKo:'에밀리 브룩스',nameEn:'Emily Brooks'}
];
// Approximate city centers. People, plants and projects are fictional examples.
const worldExampleSites=[
  ['example-pangyo','example-sangwon',0,1,'09:00','Before Service',['판교','Pangyo'],['판교 (예시)','Pangyo (example)'],['정기 점검','Routine inspection'],'',['',''],0,37.4000,127.1000],
  ['example-riyadh','example-khalid',0,3,'08:00','계약',['리야드','Riyadh'],['리야드 가스 압축 설비 (예시)','Riyadh gas compression plant (example)'],['압축기 시운전','Compressor commissioning'],'EX-SA-01',['리야드 압축기 교체','Riyadh compressor replacement'],3,24.7136,46.6753],
  ['example-ruwais','example-ahmed',1,2,'07:30','AS',['루와이스','Ruwais'],['루와이스 정유 공장 (예시)','Ruwais refinery (example)'],['진동 이상 조치','Vibration issue repair'],'EX-AE-02',['루와이스 유지보수','Ruwais maintenance'],2,24.1103,52.7306],
  ['example-doha','example-yousef',0,2,'09:00','Before Service',['도하','Doha'],['도하 LNG 기지 (예시)','Doha LNG terminal (example)'],['설치 전 점검','Pre-installation inspection'],'EX-QA-01',['도하 LNG 증설','Doha LNG expansion'],4,25.2854,51.5310],
  ['example-hamburg','example-lukas',0,2,'08:00','계약',['함부르크','Hamburg'],['함부르크 화학 공장 (예시)','Hamburg chemical plant (example)'],['공기압축기 설치','Air compressor installation'],'EX-DE-01',['함부르크 설비 교체','Hamburg equipment replacement'],2,53.5511,9.9937],
  ['example-rotterdam','example-sophie',1,1,'09:30','AS',['로테르담','Rotterdam'],['로테르담 항만 설비 (예시)','Rotterdam port facility (example)'],['긴급 고장 수리','Emergency repair'],'EX-NL-01',['로테르담 서비스 계약','Rotterdam service contract'],1,51.9244,4.4777],
  ['example-milan','example-marco',0,3,'08:30','Before Service',['밀라노','Milan'],['밀라노 발전소 (예시)','Milan power plant (example)'],['예방 정비','Preventive maintenance'],'EX-IT-01',['밀라노 정기 정비','Milan scheduled maintenance'],3,45.4642,9.1900],
  ['example-houston','example-james',0,4,'07:00','계약',['휴스턴','Houston'],['휴스턴 석유화학 단지 (예시)','Houston petrochemical complex (example)'],['압축기 패키지 시운전','Compressor package commissioning'],'EX-US-01',['휴스턴 신규 설치','Houston new installation'],5,29.7604,-95.3698],
  ['example-batonrouge','example-emily',2,2,'08:00','AS',['배턴루지','Baton Rouge'],['배턴루지 정유 공장 (예시)','Baton Rouge refinery (example)'],['오일 누유 점검','Oil leak inspection'],'EX-US-02',['배턴루지 유지보수','Baton Rouge maintenance'],2,30.4515,-91.1871]
];
function worldExampleSlots(){return worldExampleSites.map(([id,person,offset,days,time,type,city,site,task,code,project,count,latitude,longitude])=>({id,person,date:addDays(today(),offset),endDate:addDays(today(),offset+days-1),time,hours:8,type,name:mapText(...task),site:mapText(...site),mapLabel:mapText(...city),projectCode:code,projectName:project[0]?mapText(...project):'',compressorCount:count||null,latitude,longitude,isExample:true}));}

let disposeFieldMap,disposePickerMap;

const gulfSampleWeek="2026-12-07";
const gulfSampleEngineers=[
  {id:"demo-uae",nameKo:"오마르 알 누아이미",nameEn:"Omar Al Nuaimi"},
  {id:"demo-sa",nameKo:"파이살 알 하르비",nameEn:"Faisal Al Harbi"}
];
// Approximate city centers from GeoNames. The factories and visits are fictional.
const gulfSampleSites=[
  {region:"UAE",city:["아부다비","Abu Dhabi"],latitude:24.451,longitude:54.397,day:0,duration:2,time:"09:00",task:["압축기 시운전","Compressor commissioning"],project:["압축기 교체","Compressor replacement"]},
  {region:"UAE",city:["알아인","Al Ain"],latitude:24.192,longitude:55.761,day:2,duration:1,time:"10:00",task:["정기 점검","Preventive inspection"]},
  {region:"UAE",city:["마디나트 자이드","Madinat Zayed"],latitude:23.645,longitude:53.645,day:4,duration:1,time:"13:00",task:["고장 진단","Fault diagnosis"]},
  {region:"SA",city:["리야드","Riyadh"],latitude:24.688,longitude:46.722,day:0,duration:1,time:"09:30",task:["성능 시험","Performance test"],project:["압축 공기 증설","Compressed air expansion"]},
  {region:"SA",city:["담맘","Dammam"],latitude:26.434,longitude:50.103,day:1,duration:3,time:"08:30",task:["설치 전 점검","Pre-installation inspection"]},
  {region:"SA",city:["제다","Jeddah"],latitude:21.490,longitude:39.186,day:4,duration:1,time:"11:00",task:["현장 정비","On-site maintenance"]}
];
function gulfSampleSlots() {
  const visits=gulfSampleSites.map(({region,city,latitude,longitude,day,duration,time,task,project},index)=>({
    person:region==="UAE"?"demo-uae":"demo-sa",
    date:addDays(gulfSampleWeek,day),endDate:addDays(gulfSampleWeek,day+duration-1),
    name:mapText(...task),projectName:project?mapText(...project):"",
    type:project?"계약":index===2||index===5?"AS":"Before Service",
    projectCode:project?region+"-DEMO-01":"",
    compressorCount:[3,2,1,4,2,1][index],
    site:mapText(region==="UAE"?"UAE 아부다비 토후국":"사우디아라비아",region==="UAE"?"Abu Dhabi Emirate, UAE":"Saudi Arabia")
      +" · "+mapText(...city)+mapText(" 샘플 공장"," Demo Plant"),
    latitude,longitude,time,mapLabel:mapText(...city)
  }));
  visits.push({...visits[4],date:addDays(gulfSampleWeek,8),endDate:addDays(gulfSampleWeek,8),
    time:"10:00",name:mapText("후속 점검","Follow-up inspection")});
  return visits;
}
function presetFieldMapRange(mode,date) {
  const start=mode==="month"?monthStart(date):weekStart(date);
  return {start,end:mode==="month"?addDays(moveMonth(start,1),-1):addDays(start,6)};
}
function engineerMapSlots({start,end},engineers,personId,slots=state.slots) {
  return slots.filter(slot=>engineers.has(slot.person)&&(!personId||slot.person===personId)
    &&slot.date<=end&&slotEnd(slot)>=start)
    .sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
}

function coordinates(lat,lng) {
  if(lat==null||lng==null||String(lat).trim()===""||String(lng).trim()==="") return null;
  lat=Number(lat);lng=Number(lng);
  return Number.isFinite(lat)&&Number.isFinite(lng)&&Math.abs(lat)<=90&&Math.abs(lng)<=180?{lat,lng}:null;
}
function pointInGulf({lat,lng}) {
  return lat>=gulfBounds.south&&lat<=gulfBounds.north&&lng>=gulfBounds.west&&lng<=gulfBounds.east;
}
function drawAtlasBasemap(horizontal,vertical,showSaudiProvinces) {
  const canvas=document.createElement("canvas");
  canvas.width=1600;
  canvas.height=800;
  canvas.className="coordinate-basemap";
  canvas.setAttribute("aria-hidden","true");
  const ctx=canvas.getContext("2d");
  function trace(line) {
    ctx.beginPath();
    line.forEach(([lng,lat],index)=>{
      const x=horizontal(lng)*canvas.width/100,y=vertical(lat)*canvas.height/100;
      if(index===0) ctx.moveTo(x,y);else ctx.lineTo(x,y);
    });
  }
  for(const [code,rings] of Object.entries(localMapOutlines)) {
    ctx.fillStyle=code==="SAU"?"#fcf6e7":"#ead7b1";
    ctx.strokeStyle="#8c806a";
    ctx.lineWidth=1.55;
    for(const ring of rings) {
      trace(ring);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  if(showSaudiProvinces) {
    ctx.strokeStyle="#a09681";
    ctx.lineWidth=1.35;
    for(const border of saudiProvinceBorders) {
      trace(border);
      ctx.stroke();
    }
  }
  return canvas;
}
function drawCoordinateMap(host,points,onPick,onSelect,scale) {
  const positions=points.map(item=>item.point);
  const latitudes=positions.map(point=>point.lat);
  const longitudes=positions.map(point=>point.lng);
  const inGulf=positions.every(pointInGulf);
  const fittedBounds=positions.length?{
    north:Math.min(90,Math.max(...latitudes)+0.1),south:Math.max(-90,Math.min(...latitudes)-0.1),
    east:Math.min(180,Math.max(...longitudes)+0.15),west:Math.max(-180,Math.min(...longitudes)-0.15)
  }:gulfBounds;
  const bounds=inGulf&&!onPick?(scale==="regional"?regionalBounds:gulfBounds):fittedBounds;
  const regional=bounds===regionalBounds;
  const gulfDetail=bounds===gulfBounds;
  const atlas=regional||gulfDetail;
  const width=bounds.east-bounds.west,height=bounds.north-bounds.south;
  const padding=regional?0:6;
  const stretch=100-padding*2;
  const horizontal=lng=>padding+(lng-bounds.west)/width*stretch;
  const vertical=lat=>padding+(bounds.north-lat)/height*stretch;
  const plotted=document.createElement("div");
  plotted.className="site-map site-coordinate-map"+(onPick?" is-picker":"")+(atlas?" atlas-map":"")+(regional?" regional-map":"");
  plotted.style.height="100%";
  if(atlas) plotted.append(drawAtlasBasemap(horizontal,vertical,gulfDetail));
  else for(const [code,rings] of Object.entries(localMapOutlines)) {
    for(const ring of rings) {
      const longitudes=ring.map(([lng])=>lng),latitudes=ring.map(([,lat])=>lat);
      if(Math.max(...longitudes)<bounds.west||Math.min(...longitudes)>bounds.east
        ||Math.max(...latitudes)<bounds.south||Math.min(...latitudes)>bounds.north) continue;
      const land=document.createElement("div");
      land.className="coordinate-land "+code.toLowerCase();
      land.style.clipPath="polygon("+ring.map(([lng,lat])=>horizontal(lng)+"% "+vertical(lat)+"%").join(",")+")";
      plotted.append(land);
    }
  }
  if(atlas) {
    const labels=regional?regionalLabels:[
      ...saudiProvinceLabels.map(label=>[...label,"province secondary"]),
      ["UAE","UAE",22.7,55.3],["오만","Oman",19.5,57.7],["예멘","Yemen",15.9,47],
      ["이라크","Iraq",32.7,44],["이란","Iran",31.2,54],["요르단","Jordan",31.5,36.5,"secondary"],
      ["홍해","Red Sea",22,36.9,"water"],["걸프 해역","Gulf",27.1,52.2,"water"],
      ["아라비아해","Arabian Sea",17.8,58.6,"water"]
    ];
    for(const [ko,en,lat,lng,kind=""] of labels) {
      const caption=document.createElement("span");
      caption.className="coordinate-caption "+kind;
      caption.style.left=horizontal(lng)+"%";
      caption.style.top=vertical(lat)+"%";
      caption.textContent=mapText(ko,en);
      plotted.append(caption);
    }
  }
  if(bounds===gulfBounds) {
    for(const [ko,en,lat,lng,direction,secondary] of gulfReferenceCities) {
      const left=horizontal(lng)+"%",top=vertical(lat)+"%";
      const dot=document.createElement("span");
      dot.className="coordinate-city-dot";
      dot.style.left=left;
      dot.style.top=top;
      dot.setAttribute("aria-hidden","true");
      const label=document.createElement("span");
      label.className="coordinate-city reference-city "+direction+(secondary?" secondary":"");
      label.style.left=left;
      label.style.top=top;
      label.textContent=mapText(ko,en);
      plotted.append(dot,label);
    }
  }
  const cityLabelDirections=["above","right","below","below","left","right"];
  gulfSampleSites.forEach(({city,latitude,longitude},index)=>{
    if(latitude<bounds.south||latitude>bounds.north||longitude<bounds.west||longitude>bounds.east) return;
    if(regional&&(index===1||index===2)) return;
    const caption=document.createElement("span");
    caption.className="coordinate-city "+cityLabelDirections[index];
    caption.style.left=horizontal(longitude)+"%";
    caption.style.top=vertical(latitude)+"%";
    if(regional&&index===0) caption.style.marginTop="-17px";
    caption.textContent=mapText(...city);
    plotted.append(caption);
  });
  const corners=[["north",bounds.north.toFixed(2)+"°, "+bounds.west.toFixed(2)+"°"],
    ["south",bounds.south.toFixed(2)+"°, "+bounds.east.toFixed(2)+"°"]];
  corners.forEach(([name,caption])=>{
    const label=document.createElement("span");
    label.className="coordinate-axis "+name;
    label.textContent=caption;
    plotted.append(label);
  });
  const info=document.createElement("div");
  info.className="coordinate-info hide";
  info.setAttribute("aria-live","polite");
  plotted.append(info);
  let selectedIndex=null;
  function select(index,fromPin=false) {
    selectedIndex=index===selectedIndex?null:index;
    plotted.classList.toggle("has-selection",selectedIndex!==null);
    pins.forEach((marker,i)=>marker.setAttribute("aria-pressed",String(i===selectedIndex)));
    info.classList.toggle("hide",selectedIndex===null);
    info.innerHTML=selectedIndex===null?"":points[selectedIndex].html;
    onSelect(selectedIndex,fromPin);
  }
  function pin(point,label,html,index) {
    const marker=document.createElement("button");
    marker.type="button";
    marker.className="coordinate-pin";
    marker.style.left=horizontal(point.lng)+"%";
    marker.style.top=vertical(point.lat)+"%";
    if(regional) {
      const cityIndex=gulfSampleSites.findIndex(city=>Math.abs(point.lat-city.latitude)<0.15&&Math.abs(point.lng-city.longitude)<0.15);
      const offset=[[0,-17],[19,5],[-15,17]][cityIndex];
      if(offset) {
        const [x,y]=offset;
        marker.style.setProperty("--pin-x",x+"px");
        marker.style.setProperty("--pin-y",y+"px");
        const leader=document.createElement("span");
        leader.className="coordinate-pin-leader";
        leader.style.left=marker.style.left;
        leader.style.top=marker.style.top;
        leader.style.width=Math.hypot(x,y)+"px";
        leader.style.transform="rotate("+Math.atan2(y,x)+"rad)";
        plotted.append(leader);
      }
    }
    marker.textContent=String(index+1);
    marker.title=label||mapText("선택 위치","Selected location");
    marker.setAttribute("aria-label",marker.title);
    if(onSelect) marker.setAttribute("aria-pressed","false");
    marker.addEventListener("click",event=>{
      event.stopPropagation();
      if(onSelect) {select(index,true);return;}
      info.innerHTML=html||h(point.lat.toFixed(6)+", "+point.lng.toFixed(6));
      info.classList.remove("hide");
    });
    plotted.append(marker);
    return marker;
  }
  const pins=points.map(({point,label,html},index)=>pin(point,label,html,index));
  if(onPick) plotted.addEventListener("click",event=>{
    if(event.target!==plotted) return;
    const box=plotted.getBoundingClientRect();
    const x=((event.clientX-box.left)/box.width*100-6)/88;
    const y=((event.clientY-box.top)/box.height*100-6)/88;
    const point=coordinates(bounds.north-y*height,bounds.west+x*width);
    if(!point) return;
    onPick(point);
    pins.pop()?.remove();
    pins.push(pin(point,"","",0));
    info.textContent=point.lat.toFixed(6)+", "+point.lng.toFixed(6);
    info.classList.remove("hide");
  });
  host.replaceChildren(plotted);
  const dispose=()=>plotted.remove();
  dispose.select=index=>{
    if(onSelect&&(index===null||pins[index])) select(index);
  };
  return dispose;
}
function mountMap(host,status,points,{onPick,onSelect,scale}={}) {
  if(!onPick)return window.PowerDeskWorldMap(host,status,points,{onSelect,locale:language});
  status.textContent=mapText('현장 좌표 선택','Select site coordinates');
  return drawCoordinateMap(host,points,onPick,onSelect,scale);
}

function fieldMap() {
  const title=mapText("엔지니어 현장 지도","Engineer Site Map");
  if(!canOpen("schedule")) {
    screen.innerHTML=heading(title,mapText("현장 위치를 보려면 일정 읽기 권한이 필요합니다.","Schedule read access is needed to view sites."));
    return;
  }
  const {start,end}=fieldMapRange||presetFieldMapRange(fieldMapMode,selectedDate);
  const people=fieldMapSource==='example'?worldExampleEngineers:fieldMapSample?gulfSampleEngineers:state.people.filter(person=>inScope(person)&&(fieldMapSource==='reported'||(person.engineer==="예"&&schedulingEnabled(person))));
  const engineers=new Map(people.map(person=>[person.id,personName(person)]));
  const sourceSlots=fieldMapSource==='example'?worldExampleSlots():fieldMapSource==='reported'?(state.fieldReports||[]).map(report=>{
    const timestamp=new Date(report.location?.capturedAt||report.submittedAt);
    const registeredDate=report.location?.capturedDate||(Number.isFinite(timestamp.getTime())?[timestamp.getFullYear(),String(timestamp.getMonth()+1).padStart(2,'0'),String(timestamp.getDate()).padStart(2,'0')].join('-'):report.date);
    return {...report,date:registeredDate,endDate:registeredDate,time:report.location?.captureTime||report.time||'',latitude:report.location?.latitude??null,longitude:report.location?.longitude??null,mapLabel:report.site||report.name,registeredLocation:report.location,reportSubmittedAt:report.submittedAt};
  }):fieldMapSample?gulfSampleSlots():state.slots;
  let matches=fieldMapSource==='example'?sourceSlots.filter(slot=>!fieldMapPerson||slot.person===fieldMapPerson):engineerMapSlots({start,end},engineers,fieldMapPerson,sourceSlots);
  if(fieldMapSource==='reported'){const recent=new Map();for(const report of matches){const previous=recent.get(report.person);const currentHas=!!coordinates(report.latitude,report.longitude),previousHas=!!previous&&!!coordinates(previous.latitude,previous.longitude);if(!previous||(currentHas&&!previousHas)||(currentHas===previousHas&&((report.registeredLocation?.capturedAt||report.reportSubmittedAt||'')>(previous.registeredLocation?.capturedAt||previous.reportSubmittedAt||'')||((report.registeredLocation?.capturedAt||'')===(previous.registeredLocation?.capturedAt||'')&&(report.reportSubmittedAt||'')>(previous.reportSubmittedAt||'')))))recent.set(report.person,report);}matches=[...recent.values()].sort((a,b)=>personName(state.people.find(p=>p.id===a.person)).localeCompare(personName(state.people.find(p=>p.id===b.person))));}

  const groups=new Map();
  let missing=0;
  const rows=matches.map(slot=>{
    const point=coordinates(slot.latitude,slot.longitude);
    const capture=slot.registeredLocation;
    const captureLabel=fieldMapSource==='reported'?new Date(capture?.capturedAt||slot.reportSubmittedAt).toLocaleString(language==='en'?'en-US':'ko-KR'):'';
    const accuracyLabel=capture&&Number.isFinite(Number(capture.accuracy))?Math.round(Number(capture.accuracy))+'m':'—';
    const name=engineers.get(slot.person);
    const period=dateRangeLabel(slot.date,slotEnd(slot));
    const type=slot.type==="Before Service"?"BS":slot.type;
    const projectCode=slot.projectCode||slot.contractCode||"—";
    const projectName=slot.projectName||"—";
    const count=slot.compressorCount==null||slot.compressorCount===""?"—":String(slot.compressorCount);
    const factory=slot.site||mapText("공장 이름 미등록","Factory name unavailable");
    let factoryCell=h(factory);
    let siteIndex="";
    if(point) {
      const key=point.lat+","+point.lng;
      if(!groups.has(key)) groups.set(key,{point,label:slot.mapLabel||factory,index:groups.size,entries:[],people:[]});
      const group=groups.get(key);
      if(!group.people.includes(name))group.people.push(name);
      siteIndex=String(group.index);
      group.entries.push('<strong>'+h(factory)+'</strong><br>'
        +[name,period,type,projectCode,projectName,mapText("압축기 "+count+"대","Compressors: "+count)].map(h).join(" · ")
        +(fieldMapSource==='reported'?'<br>'+h(slot.name||'')+'<br>'+h(mapText('위치 등록 시각: ','Location captured: ')+captureLabel+' · '+mapText('정확도 약 ','Accuracy about ')+accuracyLabel):''));
      factoryCell='<button type="button" class="field-map-focus" data-map-pin="'+group.index+'" aria-pressed="false">'+h(factory)+'</button>';
    }else missing++;
    return '<tr data-site-row="'+siteIndex+'"><td>'+h(name)+'</td><td>'+h(period)+'</td><td>'+h(type||"—")+'</td><td>'+factoryCell+'</td>'
      +'<td>'+h(projectCode)+'</td><td>'+h(projectName)+'</td><td>'+h(count)+'</td>'
      +(fieldMapSource==='reported'?'<td>'+h(captureLabel)+'</td><td>'+h(accuracyLabel)+'</td><td><button type="button" data-report-detail="'+h(slot.id)+'">'+mapText('상세','Details')+'</button></td>':'')+'</tr>';
  }).join("");
  const points=[...groups.values()].map(group=>({...group,markerLabel:group.people.join(', ')+' · '+group.label,html:group.entries.join("<hr>")+"<br>"
    +h(group.point.lat.toFixed(6)+", "+group.point.lng.toFixed(6))}));
  const periodButtons=[["week",mapText("주간","Week")],["month",mapText("월간","Month")],["custom",mapText("기간 지정","Custom")]]
    .map(([mode,label])=>'<button type="button" data-map-mode="'+mode+'" aria-pressed="'+(fieldMapMode===mode)+'">'+label+'</button>').join("");
  const scaleButtons=[["regional",mapText("중동 전체","Regional overview")],["gulf",mapText("걸프 확대","Gulf detail")]]
    .map(([scale,label])=>'<button type="button" data-map-scale="'+scale+'" aria-pressed="'+(fieldMapScale===scale)+'">'+label+'</button>').join("");
  const demoButton=fieldMapSample?mapText("실제 일정 보기","View scheduled sites"):mapText("중동 샘플 보기","View Middle East samples");
  const description=fieldMapSource==='example'?mapText('세계지도에 표시한 예시 인원 9명(한국 · 중동 · 유럽 · 미국)입니다. 실제 등록 위치가 아닙니다.','Nine example engineers on the world map (Korea, Middle East, Europe, US). Not actual captured positions.'):fieldMapSource==='reported'
    ?mapText('선택 기간 내 등록자별 최근 등록 위치입니다. 위치는 등록 시 1회 수집하며 실시간 위치가 아닙니다.','Latest registration per staff member within the selected period. Captured once, not live tracking.')
    :fieldMapSample?mapText('샘플 데이터 · UAE와 사우디아라비아의 가상 방문 일정입니다.','Sample data · Fictional visits in UAE and Saudi Arabia.'):mapText('선택한 기간의 엔지니어 방문 예정 현장입니다.','Engineers’ scheduled sites for the selected period.');
  const sourceButtons='<div class="view-toggle" role="group" aria-label="'+mapText('표시 위치','Location source')+'">'+[...(!cloudMode?[['example',mapText('세계 예시','World examples')]]:[]),['scheduled',mapText('예정 현장','Scheduled sites')],['reported',mapText('등록 위치','Reported locations')]].map(([value,label])=>'<button type="button" data-map-source="'+value+'" aria-pressed="'+(fieldMapSource===value)+'">'+label+'</button>').join('')+'</div>';
  screen.innerHTML=heading(title,description,'<a class="mobile-link" href="./mobile.html">'+mapText('모바일 현장 등록','Mobile field registration')+'</a>')
    +'<div class="map-source-toolbar">'+sourceButtons+'</div>'
    +'<div class="panel"><div class="field-map-toolbar '+(fieldMapSource==='example'?'world-example-toolbar':'')+'">'
    +selectField("mapPerson",fieldMapSource==='reported'?mapText("등록자","Registrant"):mapText("엔지니어","Engineer"),[["",fieldMapSource==='reported'?mapText("모든 등록자","All registrants"):mapText("모든 엔지니어","All engineers")],...engineers],fieldMapPerson)
    +'<div class="field-map-period">'
    +field("mapStart",mapText("시작일","Start date"),start,"date","required")
    +field("mapEnd",mapText("완료일","End date"),end,"date","required")
    +'<div class="view-toggle" role="group" aria-label="'+mapText("지도 조회 기간","Map period")+'">'+periodButtons+'</div></div>'
    +'</div>'
    +'<div id="engineer-site-map" class="site-map"></div><p id="field-map-status" class="muted site-map-status" role="status"></p>'
    +'<p class="footnote">'+(fieldMapSource==='reported'?mapText('등록 위치 '+points.length+'곳 · 최근 등록 '+matches.length+'건','Reported locations: '+points.length+' · Latest registrations: '+matches.length):mapText("현장 "+points.length+"곳 · 일정 "+matches.length+"건",
      "Sites: "+points.length+" · Visits: "+matches.length))
    +(missing?" · "+mapText("위치 미등록 일정 "+missing+"건","Schedules without a pin: "+missing):"")
    +(fieldMapSample?' · '+mapText("도시 좌표","City coordinates")+' <a class="site-map-link" href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer">GeoNames</a>':"")+'</p></div>'
    +'<div class="panel field-map-results"><div class="toolbar"><span id="site-selection-status" role="status"></span>'
    +'<button id="clear-site-selection" class="hide" type="button">'+mapText("선택 해제","Clear selection")+'</button></div>'
    +table([fieldMapSource==='reported'?mapText("등록자","Registrant"):mapText("엔지니어","Engineer"),fieldMapSource==='reported'?mapText("기록일","Capture date"):mapText("기간","Period"),mapText("구분","Type"),
      mapText("공장 이름","Factory name"),mapText("프로젝트 코드","Project code"),mapText("프로젝트 이름","Project name"),
      mapText("압축기 대수","Compressor count")].concat(fieldMapSource==='reported'?[mapText('등록 시각','Captured at'),mapText('정확도','Accuracy'),mapText('상세','Details')]:[]),rows)+'</div>';
  const host=screen.querySelector("#engineer-site-map");
  const siteRows=screen.querySelectorAll("[data-site-row]");
  const siteButtons=screen.querySelectorAll("[data-map-pin]");
  const clearSelection=screen.querySelector("#clear-site-selection");
  const selectionStatus=screen.querySelector("#site-selection-status");
  disposeFieldMap=mountMap(host,screen.querySelector("#field-map-status"),points,{scale:fieldMapScale,onSelect:(index,fromPin)=>{
    let firstMatch;
    siteRows.forEach(row=>{
      const matchesSite=index!==null&&row.dataset.siteRow===String(index);
      row.classList.toggle("site-selected",matchesSite);
      row.classList.toggle("site-dimmed",index!==null&&!matchesSite);
      if(matchesSite) firstMatch??=row;
    });
    siteButtons.forEach(button=>button.setAttribute("aria-pressed",String(index!==null&&button.dataset.mapPin===String(index))));
    clearSelection.classList.toggle("hide",index===null);
    selectionStatus.textContent=index===null?"":points[index].label+" · "+mapText(points[index].entries.length+"건",points[index].entries.length+" visits");
    if(fromPin) firstMatch?.classList.add("site-selected");
  }});
  clearSelection.addEventListener("click",()=>{
    const previouslySelected=screen.querySelector('[data-map-pin][aria-pressed="true"]');
    disposeFieldMap.select(null);
    previouslySelected?.focus();
  });
  siteButtons.forEach(button=>button.addEventListener("click",()=>{
    disposeFieldMap.select(Number(button.dataset.mapPin));
    host.scrollIntoView({block:"center"});
  }));
  screen.querySelectorAll("[data-map-scale]").forEach(button=>button.addEventListener("click",()=>{
    const scale=button.dataset.mapScale;
    if(scale===fieldMapScale) return;
    const active=screen.querySelector('[data-map-pin][aria-pressed="true"]');
    fieldMapScale=scale;
    render();
    if(active) disposeFieldMap.select(Number(active.dataset.mapPin));
    screen.querySelector('[data-map-scale="'+scale+'"]')?.focus();
  }));
  screen.querySelectorAll('[data-map-source]').forEach(button=>button.addEventListener('click',()=>{fieldMapSource=button.dataset.mapSource;fieldMapSample=false;fieldMapAnchor=today();fieldMapRange=presetFieldMapRange(fieldMapMode==='custom'?'week':fieldMapMode,today());if(fieldMapMode==='custom')fieldMapMode='week';render();}));
  screen.querySelector('[data-action="map-sample"]')?.addEventListener("click",()=>{
    if(fieldMapSample) {
      ({mode:fieldMapMode,range:fieldMapRange,anchor:fieldMapAnchor,person:fieldMapPerson}=fieldMapSavedFilters);
    }else {
      fieldMapSavedFilters={mode:fieldMapMode,range:fieldMapRange,anchor:fieldMapAnchor,person:fieldMapPerson};
      fieldMapMode="week";
      fieldMapAnchor=gulfSampleWeek;
      fieldMapRange=presetFieldMapRange(fieldMapMode,fieldMapAnchor);
      fieldMapPerson="";
    }
    fieldMapSample=!fieldMapSample;
    render();
    screen.querySelector('[data-action="map-sample"]')?.focus();
  });
  screen.querySelectorAll("[data-map-mode]").forEach(button=>button.addEventListener("click",()=>{
    const mode=button.dataset.mapMode;
    fieldMapRange=mode==="custom"?{start,end}:presetFieldMapRange(mode,fieldMapAnchor||selectedDate);
    fieldMapMode=mode;
    render();
    screen.querySelector('[data-map-mode="'+mode+'"]')?.focus();
  }));
}
function permissionNotice(target){const label=language==='en'?(enText.get(titles[target])||titles[target]):titles[target];const mail='mailto:sw.park89@hanwha.com?subject='+encodeURIComponent('[Power Desk] '+titles[target]+' 사용 권한 신청')+'&body='+encodeURIComponent('Power Desk 사용 권한을 신청합니다.\n\n신청 메뉴: '+titles[target]+'\n이름: \n부서: \n회사 로그인 이메일: \n신청 사유: \n');return heading(h(label),ui('사용 권한이 없습니다. 관리자에게 권한을 신청해 주세요.','You do not have permission. Please request access from the administrator.'))+'<section class="panel"><h2>'+ui('권한 신청 안내','Request access')+'</h2><p>'+ui('이름, 부서, 회사 로그인 이메일과 신청 메뉴를 관리자에게 알려 주세요. 관리자 승인 후 사용할 수 있습니다.','Send your name, department, company sign-in email and requested screen to the administrator. Access is available after approval.')+'</p><p><a class="primary" href="'+h(mail)+'">'+ui('권한 신청','Request access')+'</a></p><p class="muted">'+ui('메일 작성 화면이 열립니다. 자동 발송 또는 자동 권한 부여는 하지 않습니다.','Opens an email draft. It does not send automatically or grant access.')+'</p></section>';}
function render() {
  screen.classList.remove("dashboard-screen");
  disposeFieldMap?.();
  disposeFieldMap=undefined;
  if(!cloudMode&&!canOpen(page)) page=Object.keys(titles).find(screen=>canOpen(screen))||"";
  document.querySelectorAll("[data-page]").forEach(tab=>{
    const allowed=canOpen(tab.dataset.page);
    tab.classList.toggle("hide",!cloudMode&&!allowed);
    if((cloudMode||allowed)&&tab.dataset.page===page) tab.setAttribute("aria-current","page");
    else tab.removeAttribute("aria-current");
  });
  document.querySelector("#breadcrumb").textContent="업무 공간 / "+(titles[page]||"사용 가능한 화면 없음");
  if(cloudMode&&!canOpen(page)) screen.innerHTML=permissionNotice(page);
  else if(page) ({dashboard,schedule,attendance,contacts,changes,notices,fieldMap,access})[page]();
  else screen.innerHTML=heading("사용 가능한 화면 없음","현재 역할에 열 수 있는 화면이 지정되어 있지 않습니다.");
  updateAppChrome();
  applyLanguage();
}
function sortedRange(person,first,last) {
  return {person,date:first<last?first:last,endDate:first<last?last:first};
}
function paintSelection() {
  screen.querySelectorAll("[data-calendar-date]").forEach(cell=>{
    const {calendarPerson,calendarDate}=cell.dataset;
    cell.classList.toggle("range-selected", Boolean(rangeSelection&&rangeSelection.person===(calendarPerson||null)&&within(calendarDate,rangeSelection.date,rangeSelection.endDate)));
  });
  const label=document.querySelector("#range-label");
  if(!label) return;
  const person=state.people.find(row=>row.id===rangeSelection?.person);
  label.textContent=rangeSelection
    ? [personName(person),rangeSelection.date===rangeSelection.endDate?rangeSelection.date:rangeSelection.date+" ~ "+rangeSelection.endDate].filter(Boolean).join(" · ")
    : language==="en"?(viewMode==="month"?"Drag across dates, then right-click. Select an engineer in the form for team schedules.":"Right-click a date or drag across dates for the same person."):(viewMode==="month"?"날짜를 드래그한 뒤 우클릭하세요. 전체 일정에서는 등록 창에서 엔지니어를 선택합니다.":"날짜 칸을 우클릭하거나 같은 사람의 날짜를 드래그하세요.");
  document.querySelector("#range-add").classList.toggle("hide",!rangeSelection);
}
function hideCalendarMenu() {
  document.querySelector("#calendar-menu").classList.add("hide");
  contextRange=undefined;
}
function showCalendarMenu(cell,x,y) {
  const {calendarPerson:person,calendarDate:date}=cell.dataset;
  const engineer=person||null;
  if(!schedulePeople().some(availability)) return;
  const same=rangeSelection?.person===engineer&&within(date,rangeSelection.date,rangeSelection.endDate);
  contextRange=same?rangeSelection:sortedRange(engineer,date,date);
  rangeSelection=contextRange;
  paintSelection();
  const menu=document.querySelector("#calendar-menu");
  const name=personName(state.people.find(row=>row.id===engineer))||(scheduleScope==="mine"?personName(signedInPerson()):"");
  const period=contextRange.date===contextRange.endDate?date:contextRange.date+" ~ "+contextRange.endDate;
  document.querySelector("#calendar-menu-label").textContent=[name,period].filter(Boolean).join(" · ");
  menu.classList.remove("hide");
  menu.style.left=Math.max(8,Math.min(x,window.innerWidth-menu.offsetWidth-8))+"px";
  menu.style.top=Math.max(8,Math.min(y,window.innerHeight-menu.offsetHeight-8))+"px";
  menu.querySelector("button").focus();
}
document.addEventListener("contextmenu",event=>{
  const cell=event.target.closest("[data-calendar-date]");
  if(page!=="schedule"||!cell||editor.open) return;
  event.preventDefault();
  showCalendarMenu(cell,event.clientX,event.clientY);
});
document.addEventListener("pointerdown",event=>{
  if(!event.target.closest("#calendar-menu")) hideCalendarMenu();
  if(page!=="schedule"||editor.open||event.button!==0||event.pointerType==="touch"||!schedulePeople().some(availability)) return;
  const button=event.target.closest("button");
  if(button&&!(viewMode==="month"&&button.classList.contains("month-day"))) return;
  const cell=event.target.closest("[data-calendar-date]");
  if(!cell) return;
  calendarDrag={id:event.pointerId,person:cell.dataset.calendarPerson||null,date:cell.dataset.calendarDate};
  rangeSelection=sortedRange(calendarDrag.person,calendarDrag.date,calendarDrag.date);
  paintSelection();
});
document.addEventListener("pointermove",event=>{
  if(calendarDrag?.id!==event.pointerId||!(event.buttons&1)) return;
  const cell=document.elementFromPoint(event.clientX,event.clientY)?.closest("[data-calendar-date]");
  if(!cell||(cell.dataset.calendarPerson||null)!==calendarDrag.person) return;
  rangeSelection=sortedRange(calendarDrag.person,calendarDrag.date,cell.dataset.calendarDate);
  paintSelection();
});
document.addEventListener("pointerup",event=>{if(calendarDrag?.id===event.pointerId) calendarDrag=undefined;});
document.addEventListener("pointercancel",event=>{if(calendarDrag?.id===event.pointerId) calendarDrag=undefined;});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape") {hideCalendarMenu();rangeSelection=undefined;paintSelection();return;}
  if(page!=="schedule"||editor.open) return;
  const cell=event.target.closest("[data-calendar-date]");
  if(!cell) return;
  if(event.key==="ContextMenu"||(event.shiftKey&&event.key==="F10")) {
    event.preventDefault();
    const rect=cell.getBoundingClientRect();
    showCalendarMenu(cell,rect.left,rect.bottom);
  }
  if(event.shiftKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)&&schedulePeople().some(availability)) {
    event.preventDefault();
    const {calendarPerson,calendarDate:date}=cell.dataset;
    const person=calendarPerson||null;
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key];
    if(viewMode==="week"&&Math.abs(step)>1) return;
    const next=addDays(date,step);
    if(viewMode==="month"?monthStart(next)!==monthStart(date):!inWeek(next,week)) return;
    const origin=rangeSelection?.person===person&&rangeSelection.anchor?rangeSelection.anchor:date;
    rangeSelection={...sortedRange(person,origin,next),anchor:origin};
    paintSelection();
    const selector=person?'[data-calendar-person="'+CSS.escape(person)+'"][data-calendar-date="'+next+'"] .add-slot':'[data-calendar-date="'+next+'"] .month-day';
    const nextCell=screen.querySelector(selector) || screen.querySelector(person?'[data-calendar-person="'+CSS.escape(person)+'"][data-calendar-date="'+next+'"]':'[data-calendar-date="'+next+'"]');
    nextCell?.focus();
  }
});
document.querySelector("#language-select").addEventListener("change",event=>{
  language=event.target.value==="en"?"en":"ko";
  try{try {localStorage.setItem(languageKey,language);} catch(error) {console.info("Language preference not saved");}}catch{}
  hideCalendarMenu();
  render();
});
document.querySelector("#country-select")?.addEventListener("change",event=>{
  if(viewScope()!=="all") {render();return;}
  countryFilter=countryCodes.includes(event.target.value)?event.target.value:"all";
  try {localStorage.setItem("power-desk-country-filter",countryFilter);} catch(error) {console.info("Country filter not saved");}
  rangeSelection=undefined;hideCalendarMenu();render();
});
document.addEventListener("change",async event=>{
  const personId=event.target.dataset?.personCountry;if(!personId)return;
  if(role!=="admin"||viewScope()!=="all") {render();return;}
  const person=state.people.find(row=>row.id===personId),account=person&&state.accounts.find(row=>row.id===linkedAccount(person));
  if(!account) {render();return;}
  const previous=account.country;account.country=countryCodes.includes(event.target.value)?event.target.value:"";
  state=window.EngineerDeskData.normalize(state);
  if(!await save()) {account.country=previous;state=window.EngineerDeskData.normalize(state);return;}
  render();toast(ui(personName(person)+" 님의 근무 국가를 "+countryLabel(account.country)+"(으)로 바꿨습니다.",personName(person)+"'s work country: "+countryLabel(account.country)));
});
document.addEventListener("click",async event=>{
  const yearButton=event.target.closest("[data-holiday-year]");
  if(yearButton) {holidayYear=yearButton.dataset.holidayYear;render();return;}
  const remove=event.target.closest("[data-holiday-delete]");
  if(!remove||role!=="admin") return;
  const row=(state.holidays||[]).find(item=>item.id===remove.dataset.holidayDelete);
  if(!row||!scopedCountries().includes(row.country)||!confirm(ui(countryLabel(row.country)+" "+row.date+" "+row.name+" 공휴일을 삭제할까요?","Delete this holiday?"))) return;
  const previous=state.holidays;state.holidays=state.holidays.filter(item=>item.id!==row.id);
  if(!await save()) {state.holidays=previous;return;}
  render();toast(ui("공휴일을 삭제했습니다.","Holiday deleted."));
});
document.addEventListener("submit",async event=>{
  if(event.target.id!=="holiday-form") return;
  event.preventDefault();
  if(role!=="admin") return;
  const data=Object.fromEntries(new FormData(event.target).entries());
  const name=String(data.name||"").trim();
  if(!scopedCountries().includes(data.country)||!/^\d{4}-\d{2}-\d{2}$/.test(data.date||"")||!name) {toast(ui("국가, 날짜, 공휴일 이름을 확인하세요.","Check the country, date and name."));return;}
  if((state.holidays||[]).some(item=>item.country===data.country&&item.date===data.date)) {toast(ui("같은 국가에 같은 날짜의 공휴일이 이미 있습니다.","That holiday date already exists."));return;}
  const previous=state.holidays||[];
  state.holidays=[...previous,{id:"hol-"+data.country+"-"+data.date,country:data.country,date:data.date,name:name.slice(0,80)}];
  if(!await save()) {state.holidays=previous;return;}
  holidayYear=data.date.slice(0,4);render();toast(ui("공휴일을 추가했습니다.","Holiday added."));
});
document.addEventListener("input",event=>{
  if(event.target.id==="contact-search") {contactTerm=event.target.value; contactList();}
  if(event.target.name==="date"&&["slots","absences"].includes(editor.dataset.collection)) syncPeriodDates();
});
document.addEventListener("change",async event=>{
  if(page==="fieldMap"&&screen.contains(event.target)&&["mapStart","mapEnd","mapPerson"].includes(event.target.name)) {
    const name=event.target.name;
    if(name==="mapPerson") fieldMapPerson=event.target.value;
    else if(event.target.value) {
      let start=screen.querySelector('[name="mapStart"]').value;
      let end=screen.querySelector('[name="mapEnd"]').value;
      if(!start||!end||start>end) start=end=event.target.value;
      fieldMapRange={start,end};
      fieldMapAnchor=start;
      fieldMapMode="custom";
    }
    render();
    screen.querySelector('[name="'+name+'"]')?.focus();
    return;
  }
  const {permissionRole,permissionPage,permissionKind}=event.target.dataset;
  if(permissionRole&&permissionPage) {
    if(role!=="admin"||page!=="access"||!screenRoles.includes(permissionRole)||(!managedPages.includes(permissionPage)&&permissionPage!=="backup")) return;
    state.screenWrite ??= {};
    state.screenWrite[permissionRole] ??= {};
    if(permissionKind==="write") {
      state.screenWrite[permissionRole][permissionPage]=event.target.checked;
      if(event.target.checked) state.screenAccess[permissionRole][permissionPage]=true;
    } else {
      state.screenAccess[permissionRole][permissionPage]=event.target.checked;
      if(!event.target.checked) state.screenWrite[permissionRole][permissionPage]=false;
    }
    if(!await save()) return;
    access();
    toast("화면 권한을 변경했습니다.");
    return;
  }
  if(event.target.id==="change-filter") {changeFilter=event.target.value; changes(); document.querySelector("#change-filter").focus();}
  if(event.target.id==="show-inactive") {showInactive=event.target.checked; schedule(); document.querySelector("#show-inactive").focus();}
  if(event.target.name==="type"&&editor.dataset.collection==="slots") updateContractFields(event.target.value);
  if(event.target.name==="type"&&editor.dataset.collection==="absences") editor.querySelector('[name="hours"]').value=absenceTypes[event.target.value];
  if(event.target.id==="card-photo"&&event.target.files?.[0]) recognizeCard(event.target.files[0]);
});
document.addEventListener("click",async event=>{
  const button=event.target.closest("button");
  if(!button) return;
  const actionWriteScreen={"new-slot":"schedule","new-absence":"attendance","new-contact":"contacts","scan":"contacts","camera":"contacts","camera-start":"contacts","camera-capture":"contacts","new-change":"changes","new-notice":"notices"};if(actionWriteScreen[button.dataset.action]&&!canWrite(actionWriteScreen[button.dataset.action]))return;
  if(button.dataset.page) {
    if(!cloudMode&&!canOpen(button.dataset.page)) return;
    navigateTo(button.dataset.page); return;
  }
  const {action,id,person,date}=button.dataset;
  if(action==="prev"||action==="next") {
    rangeSelection=undefined;
    const step=action==="prev"?-1:1;
    selectedDate=page==="schedule"&&viewMode==="month"?moveMonth(selectedDate,step):addDays(week,step*7);
    week=weekStart(selectedDate); render();
  } else if(action==="view-week"||action==="view-month") {
    rangeSelection=undefined;
    viewMode=action==="view-month"?"month":"week";
    week=weekStart(selectedDate); schedule(); document.querySelector('[data-action="'+action+'"]').focus();
  } else if(action==="scope-team"||action==="scope-mine") {
    scheduleScope=action==="scope-mine"?"mine":"team";
    rangeSelection=undefined;
    hideCalendarMenu();
    schedule(); document.querySelector('[data-action="'+action+'"]').focus();
  } else if(action==="today") {
    rangeSelection=undefined;
    selectedDate=today(); week=weekStart(selectedDate); render();
  } else if(action==="select-day") {
    selectedDate=date; week=weekStart(date); schedule(); document.querySelector('[data-action="select-day"][data-date="'+date+'"]').focus();
  } else if(action==="context-add"||action==="range-add") {
    const period=action==="context-add"?contextRange:rangeSelection;
    hideCalendarMenu();
    if(period) openForm("slots",{...period,person:period.person||(scheduleScope==="mine"?signedInPerson()?.id:"")});
  } else if(action==="new-slot") {
    if(!schedulePeople().some(availability)) {toast("일정을 배정할 활성 엔지니어가 없습니다."); return;}
    const engineer=person||(scheduleScope==="mine"?signedInPerson()?.id:"");
    openForm("slots",{person:engineer,date:date||selectedDate});
  } else if(action==="new-absence") {
    const engineer=state.people.find(person=>person.status==="활성"&&inScope(person));
    if(!engineer) {toast("근태를 등록할 활성 직원이 없습니다.");return;}
    openForm("absences",{person:engineer.id});
  } else if(action==="new-contact") openForm("contacts");
  else if(action==="scan") openForm("contacts",cardSample);
  else if(action==="new-change") openForm("changes");
  else if(action==="new-notice") openForm("notices");
  else if(action==="edit-capacity"&&role==="admin") openCapacityEditor(person);
  else if(action==="new-account"&&role==="admin") {if(cloudMode)openOrganizationUserPicker();else openM365UserPicker();}
  else if(action==="manual-account"&&role==="admin") openManualUserRegistration();
  else if(action==="m365-settings"&&role==="admin") openM365Settings();
  else if(action==="new-person"&&role==="admin") openForm("people");
  else if(action==="reminder") openReminder();
  else if(action==="weekly-report") openWeeklyReport();
  else if(action==="download-dashboard") {
    const report=weeklyReport(editor.querySelector("#report-form").dataset.start);
    drawDashboard(report).toBlob(file=>{if(file) downloadFile(file,"weekly-dashboard-"+report.start+".png");else toast("PNG 이미지를 만들지 못했습니다.");},"image/png");
  }
  else if(action==="close-dialog") editor.close();
  else if(action==="remove-row"&&role==="admin") {
    const {collection,id:recordId}=editor.dataset;
    if(collection==="people"&&(state.slots.some(slot=>slot.person===recordId)||state.absences.some(row=>row.person===recordId))) {toast("일정이나 근태 이력이 있는 인원은 비활성화해 주세요."); return;}
    if(collection==="accounts"||!confirm("이 샘플 항목을 삭제할까요?")) return;
    state[collection]=state[collection].filter(row=>row.id!==recordId);
    if(!await save()) return; editor.close(); render(); toast("삭제했습니다.");
  } else if(action?.startsWith("edit-")) {
    const collection={ "edit-slot":"slots","edit-absence":"absences","edit-contact":"contacts","edit-change":"changes","edit-notice":"notices","edit-account":"accounts","edit-person":"people"}[action];
    if(!collection||(["accounts","people"].includes(collection)&&role!=="admin")) return;
    const row=state[collection].find(item=>item.id===id);
    if(collection==="slots"&&scheduleScope==="mine"&&row?.person!==signedInPerson()?.id) return;
    if(row) openForm(collection,row);
  }
});
editor.addEventListener("close",()=>{
  closeCamera();
  disposePickerMap?.();
  disposePickerMap=undefined;
  editor.classList.remove("report-dialog");
});
editor.addEventListener("submit",async event=>{
  event.preventDefault();
  if(event.target.id==="report-form") {
    const report=weeklyReport(event.target.dataset.start);
    const recipient=new FormData(event.target).get("reportEmail").trim();
    try {
      const image=drawDashboard(report).toDataURL("image/png").split(",")[1];
      if(!image) throw new Error("PNG encoding failed");
      downloadFile(new Blob([buildReportEmail(report,recipient,image)],{type:"message/rfc822"}),"weekly-report-"+report.start+".eml");
      toast("표와 이미지를 담은 메일 초안을 저장했습니다.");
    } catch {toast("메일 초안을 만들지 못했습니다. 이메일 주소를 확인하거나 PNG를 내려받아 첨부하세요.");}
    return;
  }
  const {collection,id}=editor.dataset;
  if(["accounts","people"].includes(collection)&&role!=="admin") return;
  const target={slots:"schedule",absences:"attendance",contacts:"contacts",changes:"changes",notices:"notices"}[collection];
  if(target&&!canWrite(target)) {toast("입력·수정 권한이 없습니다.");return;}
  if(collection==="slots"&&id&&!canEditSlot(state.slots.find(row=>row.id===id))) {toast("본인 일정만 수정할 수 있습니다.");return;}
  const form=event.target;
  const data=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]));
  if(!assignBusinessCountry(collection,data)){toast(ui("등록 국가를 선택하세요.","Select a record country."));return;}
  if(collection==="notices") {data.name=data.title;data.pinned=new FormData(form).get("pinned")==="1";}
  if(["accounts","people","contacts"].includes(collection)) {
    data.nameKo=data.nameKo||"";data.nameEn=data.nameEn||"";data.name=data.nameKo||data.nameEn;
    if(!data.name){toast(language==="en"?"Enter a name in Korean or English.":"한국어 또는 영어 이름을 입력하세요.");return;}
  }
  if(collection!=="absences"&&!data.name) {toast("이름 또는 제목을 입력하세요."); return;}
  if(collection==="absences") {
    data.hours=Number(data.hours);
    data.includeWeekends=data.includeWeekends==="1";
    if(!data.person||!data.date||!data.endDate||data.endDate<data.date||!Number.isFinite(data.hours)||data.hours<=0||data.hours>24) {toast("엔지니어, 시작일·종료일과 하루 차감 시간을 확인하세요.");return;}
    if(!absencesConflict(data,data)) {toast("차감할 평일이 없습니다. 기간에 주말을 포함해 주세요.");return;}
    if(state.absences.some(row=>row.person===data.person&&row.id!==id&&absencesConflict(row,data))) {toast("차감 날짜가 겹치는 근태가 있습니다. 기존 근태를 열어 수정하세요.");return;}
    selectedDate=data.date;week=weekStart(selectedDate);
  }
  if(collection==="slots") {
    if(role!=="admin"&&id&&state.slots.find(row=>row.id===id)?.person!==signedInPerson()?.id) {toast("본인 일정만 수정할 수 있습니다.");return;}
    if(role!=="admin"&&data.person!==signedInPerson()?.id) {toast("본인 일정만 입력하고 수정할 수 있습니다.");return;}
    if(data.type==="계약"&&!data.salesperson) {toast("계약 방문의 영업 담당자를 입력하세요."); return;}
    if(data.type!=="계약") {data.salesperson="";data.contractCode="";data.projectCode="";data.projectName="";}
    const point=coordinates(data.latitude,data.longitude);
    if((data.latitude||data.longitude)&&!point) {
      toast(mapText("위도와 경도를 모두 입력하거나 두 값을 비워 주세요.","Enter both latitude and longitude, or leave both blank."));
      return;
    }
    data.latitude=point?.lat??null;
    data.longitude=point?.lng??null;
    if(data.compressorCount!=="") {
      const count=Number(data.compressorCount);
      if(!Number.isSafeInteger(count)||count<0) {
        toast(mapText("대상 압축기 대수는 0 이상의 정수로 입력하세요.","Enter a whole compressor count of zero or more."));
        return;
      }
      data.compressorCount=count;
    }else data.compressorCount=null;
    data.hours=Number(data.hours);
    if(!data.person||!data.date||!data.endDate||data.endDate<data.date||!data.time||!Number.isSafeInteger(data.hours)||data.hours<1||data.hours>24) {toast(mapText("엔지니어·기간과 하루 업무시간(1~24시간 정수)을 확인하세요.","Check the assignee, dates and whole-number daily hours from 1 to 24."));return;}
    const [hour,minute]=data.time.split(":").map(Number);
    if(hour+minute/60+data.hours>24) {toast("자정을 넘기는 일정은 날짜별로 나누어 등록하세요."); return;}
    rangeSelection=undefined; week=weekStart(data.date); selectedDate=data.date;
  }
  if(collection==="accounts") {
    data.email=data.email.toLowerCase();
    data.showOnSchedule=data.showOnSchedule==='1';data.weeklyCapacity=Number(data.weeklyCapacity);
    if(!Number.isFinite(data.weeklyCapacity)||data.weeklyCapacity<0||data.weeklyCapacity>168){toast(mapText('주간 가용 시간을 확인하세요.','Check weekly capacity.'));return;}
    if(state.accounts.some(account=>account.email.toLowerCase()===data.email&&account.id!==id)) {toast("같은 로그인 ID가 이미 있습니다."); return;}
    if(id==="a0"&&data.role!=="admin") {toast("이 예시에서는 기본 운영 관리자를 유지합니다."); return;}
    if(viewScope()!=="all") {data.country=viewScope();data.viewScope=(id&&state.accounts.find(account=>account.id===id)?.viewScope)||viewScope();}
    else {data.country=countryCodes.includes(data.country)?data.country:"";data.viewScope=["all",...countryCodes].includes(data.viewScope)?data.viewScope:"all";}
    if(id===loginAccount&&data.viewScope!=="all"&&viewScope()==="all") {toast("현재 로그인한 관리자의 조회 범위는 전체 국가로 유지합니다."); return;}
    state.log.unshift({name:data.name,role:data.role,time:new Date().toLocaleString("ko-KR")});
  }
  if(collection==="notices") {
    if(data.startDate&&data.endDate&&data.endDate<data.startDate) {toast("게시 종료일은 시작일 이후여야 합니다.");return;}
    data.author=id?(state.notices.find(notice=>notice.id===id)?.author||accountName(state.accounts.find(account=>account.id===loginAccount))):accountName(state.accounts.find(account=>account.id===loginAccount));
  }
  if(collection==="people") {
    data.capacity=Number(data.capacity);
    if(data.accountId&&state.people.some(person=>person.id!==id&&linkedAccount(person)===data.accountId)) {
      toast("이 로그인 계정에 연결된 인원이 이미 등록되어 있습니다.");return;
    }
  }
  const record={...(id?state[collection].find(row=>row.id===id)||{}:{}),...data,id:id||(crypto.randomUUID?.()??String(Date.now())+"-"+Math.random().toString(36).slice(2))};
  state[collection]=id ? state[collection].map(row=>row.id===id?record:row) : [...state[collection],record];
  if(collection==="accounts")syncAdminAccountPerson(record);
  if(!await save()) return; editor.close(); render(); toast("저장했습니다.");
});

// Power Desk interface, dashboard, backup and installable web app.
const icons={"home":"M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z","calendar":"M4 5h16v16H4z M7 3v4 M17 3v4 M4 10h16 M8 14h2 M14 14h2 M8 18h2","notice":"M4 4h16v16H4z M8 8h8 M8 12h8 M8 16h5","map":"M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z M12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6","users":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M17 4a4 4 0 0 1 0 7 M22 21v-2a4 4 0 0 0-3-3.87","clock":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2","changes":"M4 7h14l-3-3 M20 17H6l3 3 M20 7v5 M4 17v-5","shield":"M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6","search":"M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6","arrow":"M5 12h14 M14 7l5 5-5 5","help":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4 M12 17h.01","download":"M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5","upload":"M12 15V3 M7 8l5-5 5 5 M4 16v5h16v-5","menu":"M4 6h16 M4 12h16 M4 18h16"};
function icon(name){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(icons[name]||icons.home)+'"/></svg>';}
function ui(ko,en){return language==='en'?en:ko;}
function navigateTo(target){if(!titles[target]||(!cloudMode&&!canOpen(target)))return;page=target;rangeSelection=undefined;hideCalendarMenu();render();document.body.classList.remove('menu-open');document.querySelector('.mobile-menu').setAttribute('aria-expanded','false');}
function dashboard(){
  screen.classList.add("dashboard-screen");
  const report=weeklyDashboard(week),engineers=report.byPerson.filter(p=>p.engineer==='예');
  const assigned=engineers.reduce((s,p)=>s+p.hours,0),capacity=engineers.reduce((s,p)=>s+p.available,0),load=capacity?Math.round(assigned/capacity*100):0;
  const pending=state.changes.filter(c=>c.status!=='완료'),overdue=pending.filter(c=>c.due<today()),todays=slotsInRange(today(),addDays(today(),1)).filter(s=>report.byPerson.some(p=>p.id===s.person)).sort((a,b)=>a.time.localeCompare(b.time));
  const shownNotices=state.notices.filter(n=>n.status==='게시'&&(!n.startDate||n.startDate<=today())&&(!n.endDate||n.endDate>=today())&&(n.audience==='전체'||role==='admin'||n.audience===roles[role])).sort((a,b)=>Number(b.pinned)-Number(a.pinned)).slice(0,2);
  const dateLabel=new Date(today()+'T00:00:00').toLocaleDateString(language==='en'?'en-US':'ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'});
  const go=(target,label)=>canOpen(target)?'<button class="text-link" data-app-action="navigate" data-target="'+target+'">'+label+' '+icon('arrow')+'</button>':'';
  const stats=[[ui('활성 엔지니어','Active engineers'),state.people.filter(p=>p.engineer==='예'&&availability(p)).length,ui('현장 배정 가능한 인원','Available for assignments'),'users','teal','schedule'],[ui('엔지니어 부하율','Engineer utilization'),load+'%',assigned+' / '+capacity+'h','changes','blue','schedule'],[ui('오늘의 일정','Today’s assignments'),todays.length,ui('엔지니어 · 사무직','Engineers and office staff'),'calendar','purple','schedule'],[ui('검토할 변경 사항','Open changes'),pending.length,ui('진행 중인 조치 항목','Actions in progress'),'clock','amber','changes'],[ui('가용 시간 초과','Over capacity'),report.over,ui('근태 반영 기준','Attendance-adjusted'),'shield','red','schedule']];
  const statHtml=stats.map(([label,value,copy,ico,color,target])=>'<div class="metric dash-metric '+color+'"><span class="metric-icon">'+icon(ico)+'</span><div><small>'+label+'</small><strong>'+value+'</strong><small>'+copy+'</small></div></div>').join('');
  const chartMaximum=Math.max(1,...report.dates.map(d=>report.byPerson.reduce((sum,p)=>sum+p.slots.filter(x=>x.date===d).reduce((s,x)=>s+x.hours,0),0)));
  const chartRows=report.dates.map((d,i)=>{const sum=report.byPerson.reduce((s,p)=>s+p.slots.filter(x=>x.date===d).reduce((a,x)=>a+x.hours,0),0);return '<div class="chart-column"><span class="chart-value">'+sum+'h</span><div class="chart-track"><div class="chart-bar '+(d===today()?'is-today':'')+'" style="height:'+Math.max(3,Math.min(100,sum/chartMaximum*100))+'%"></div></div><span>'+ui(['일','월','화','수','목','금','토'][i],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][i])+'</span><small>'+shortDay(d)+'</small></div>';}).join('');
  const teamRows=engineers.slice(0,6).map(p=>{const ratio=p.available?Math.round(p.hours/p.available*100):0;return '<div class="workload-row"><span class="avatar">'+h(personName(p)[0])+'</span><div class="workload-name"><strong>'+h(personName(p))+'</strong><small>'+p.hours+' / '+p.available+'h</small></div><div class="workload-progress"><span>'+ratio+'%</span><div class="bar '+(ratio>100?'over':'')+'"><b style="width:'+Math.min(100,ratio)+'%"></b></div></div></div>';}).join('');
  const scheduleRows=todays.slice(0,5).map(s=>'<div class="activity-row"><span class="time-chip">'+h(s.time)+'</span><div><strong>'+h(s.name)+'</strong><small>'+h(personName(state.people.find(p=>p.id===s.person)))+' · '+h(s.site||s.type)+'</small></div><span class="pill gray">'+s.hours+'h</span>'+(canOpen('schedule')?'<button class="row-open" data-action="edit-slot" data-id="'+h(s.id)+'" aria-label="'+h(s.name)+' '+ui('열기','Open')+'">'+icon('arrow')+'</button>':'')+'</div>').join('');
  const changeRows=pending.slice(0,4).map(c=>'<div class="activity-row"><span class="change-bullet '+(c.due<today()?'late':'')+'">'+icon('changes')+'</span><div><strong>'+h(c.name)+'</strong><small>'+ui('검토 기한 ','Review by ')+h(c.due)+'</small></div><span class="pill '+(c.due<today()?'warn':'gray')+'">'+ui(c.due<today()?'기한 경과':'진행 중',c.due<today()?'Overdue':'Open')+'</span></div>').join('');
  screen.innerHTML=heading(ui('운영 대시보드','Operations dashboard'),ui('일정, 부하율 및 주요 업무 현황을 확인합니다.','Review schedules, workload and key actions.'),'<span class="dashboard-date">'+icon('calendar')+h(dateLabel)+'</span>')+'<div class="metrics five">'+statHtml+'</div><div class="attention-strip">'+(canOpen('schedule')?'<button class="attention red" data-app-action="navigate" data-target="schedule">'+icon('shield')+ui('가용 시간 초과 ','Over capacity: ')+report.over+ui('명 · 배정 확인',' · Review assignments')+icon('arrow')+'</button>':'')+(canOpen('changes')?'<button class="attention amber" data-app-action="navigate" data-target="changes">'+icon('clock')+ui('검토 기한 경과 ','Overdue reviews: ')+overdue.length+ui('건 · 조치 확인',' · Review actions')+icon('arrow')+'</button>':'')+'</div><div class="dashboard-grid"><div class="panel"><div class="toolbar"><div><h2>'+ui('주간 업무 배정','Weekly assignments')+'</h2></div><small>'+shortDay(week)+' – '+shortDay(addDays(week,6))+'</small></div><div class="weekly-chart" role="img" aria-label="'+ui('요일별 주간 배정 시간','Daily assigned hours')+'">'+chartRows+'</div><div class="chart-summary"><div><strong>'+report.hours+'h</strong><small>'+ui('이번 주 배정','Assigned this week')+'</small></div><div><strong>'+report.net+'h</strong><small>'+ui('근태 반영 가용','Available after leave')+'</small></div><div><strong>'+state.contacts.length+'</strong><small>'+ui('고객 연락처','Customer contacts')+'</small></div></div></div><div class="panel"><div class="toolbar"><div><h2>'+ui('엔지니어 부하 현황','Engineer workload')+'</h2></div>'+go('schedule',ui('전체 보기','View all'))+'</div>'+teamRows+'</div><div class="panel"><div class="toolbar"><div><h2>'+ui('오늘의 일정','Today’s schedule')+' <span class="count-subtle">'+todays.length+'</span></h2></div>'+go('schedule',ui('일정 보기','View schedule'))+'</div>'+(scheduleRows||'<div class="empty">'+icon('calendar')+'<p>'+ui('오늘 배정된 일정이 없습니다.','No assignments today.')+'</p></div>')+'</div><div class="panel"><div class="toolbar"><div><h2>'+ui('확인이 필요한 변경','Changes to review')+'</h2></div>'+go('changes',ui('전체 보기','View all'))+'</div>'+((canOpen('changes')||canOpen('dashboard'))?(changeRows||'<p class="empty">'+ui('검토할 항목이 없습니다.','Nothing to review.')+'</p>'):'<p class="empty">'+ui('변화관리 조회 권한이 없습니다.','Change management access is restricted.')+'</p>')+'</div><div class="panel notice-panel"><div class="toolbar"><div><h2>'+ui('팀 공지사항','Team updates')+'</h2></div>'+go('notices',ui('공지 보기','View notices'))+'</div>'+((canOpen('notices')||canOpen('dashboard'))?shownNotices.map(n=>'<article class="dashboard-notice"><span class="notice-icon">'+icon('notice')+'</span><div><strong>'+h(n.title)+'</strong><p>'+h(n.body)+'</p><small>'+h(n.startDate)+' · '+h(n.author)+'</small></div><span class="pill">'+ui(n.pinned?'중요':'게시',n.pinned?'Pinned':'Published')+'</span></article>').join(''):'<p class="empty">'+ui('공지 조회 권한이 없습니다.','Notice access is restricted.')+'</p>')+'</div></div>';
}
function translateAppShell(){
  document.querySelector('.workspace-label').childNodes[1].nodeValue=ui('엔지니어 운영팀 ','Operations team ');
  document.querySelector('.brand small').textContent=ui('현장 운영 시스템','Field operations');document.querySelector('.mobile-nav-link span').textContent=ui('모바일 현장 등록','Mobile field registration');
  document.querySelectorAll('.nav-label').forEach((el,i)=>el.textContent=ui(['업무 현황','운영 관리','관리'][i],['Workspace','Operations','Administration'][i]));
  document.querySelector('.quick-search span').textContent=ui('화면 빠른 이동','Quick navigation');document.querySelector('.quick-search').setAttribute('aria-label',ui('화면 빠른 이동','Quick navigation'));
  document.querySelector('.top-actions [data-app-action="backup"]').setAttribute('aria-label',ui('데이터 백업','Export backup'));document.querySelector('.top-actions [data-app-action="help"]').setAttribute('aria-label',ui('시스템 안내','System guide'));
}
function updateAppChrome(){document.querySelector('.mobile-nav-link').classList.toggle('hide',!cloudMode&&!canOpen('schedule'));document.querySelectorAll('.nav-label').forEach((el,i)=>{const groups=[['dashboard','schedule','notices','fieldMap'],['contacts','attendance','changes'],['access']];el.classList.toggle('hide',!cloudMode&&!groups[i].some(p=>canOpen(p)));});document.querySelector('.top-actions [data-app-action="backup"]').classList.toggle('hide',!canExportBackup());document.querySelector('.quick-search').classList.remove('hide');document.querySelector('#breadcrumb').textContent=titles[page]||ui('접근 해제','Access disabled');const countrySelect=document.querySelector('#country-select');if(countrySelect&&countryApi()){const scope=viewScope();const choices=scope==='all'?[['all',ui('전체 국가','All countries')],...countryCodes.map(c=>[c,countryLabel(c)])]:[[scope,countryLabel(scope)]];countrySelect.innerHTML=choices.map(([v,l])=>'<option value="'+v+'"'+(v===activeCountry()?' selected':'')+'>'+h(l)+'</option>').join('');countrySelect.disabled=scope!=='all';const countryLabelEl=document.querySelector('#country-label');if(countryLabelEl)countryLabelEl.textContent=ui('조회 국가','Country');countrySelect.title=scope==='all'?ui('조회할 국가를 고릅니다.','Choose the country to view.'):ui('이 계정은 지정된 국가만 조회합니다.','This account can view only its assigned country.');}document.querySelector('#notice-count').hidden=false;document.querySelector('#notice-count').textContent=state.notices.filter(n=>n.status==='게시').length;document.title=(titles[page]||'Power Desk')+' | Power Desk';}
function showAppDialog(title,body){const d=document.querySelector('#app-dialog');d.innerHTML='<div class="dialog-head"><h2 id="app-dialog-title">'+title+'</h2><button data-app-action="close-dialog" aria-label="'+ui('닫기','Close')+'">×</button></div>'+body;d.showModal();}
function appHelp(){if(cloudMode){showAppDialog(ui("Power Desk 운영 안내","Power Desk operations"),"<p>회사 계정 로그인과 서버 저장을 사용합니다. 권한과 등록 여부는 서버에서 확인합니다. 네트워크 또는 충돌 오류 시 새로고침 후 다시 편집하세요. 자동 메일 발송과 M365 조직 검색은 연결 전까지 제공하지 않습니다.</p>");return;}if(role==='viewer'){showAppDialog(ui('뷰어 권한 안내','Viewer permissions'),'<p>'+ui('관리자가 권한 관리에서 설정한 조회·입력/수정 권한이 적용됩니다. 기본값은 대시보드 조회이며 다른 화면과 입력 권한도 관리자가 조절할 수 있습니다.','The read/write rights configured by the administrator are applied. The default is dashboard read access; other screens and writes are configurable.')+'</p><p>'+ui('현재 화면 권한은 프로토타입 기능이며 실제 사용자 인증이나 서버 권한 검증은 아닙니다.','These prototype screen permissions are not authenticated server authorization.')+'</p>'+(canExportBackup()?'<button data-app-action="backup">'+ui('데이터 백업','Export backup')+'</button>':''));return;}showAppDialog(ui('Power Desk 웹앱 안내','About Power Desk'),'<p class="help-intro">'+ui('엔지니어와 사무직의 업무 정보를 관리하는 시스템입니다.','An operations workspace for engineers and office staff.')+'</p><div class="help-block"><strong>'+ui('주요 기능','Available in this version')+'</strong><p>'+ui('일정 등록·수정, 주간·월간 달력, 근태 반영 부하율, 공지, 지도 좌표, 연락처, 변화관리와 권한 관리 화면을 사용할 수 있습니다.','Schedules, calendars, utilization, leave, notices, site coordinates, contacts, change management and role previews.')+'</p></div><div class="help-block warning"><strong>'+ui('실제 운영 전 알아두세요','Before production use')+'</strong><p>'+ui('데이터는 이 브라우저의 localStorage에 저장됩니다. 다른 사용자·기기와 공유되지 않습니다. 권한 관리 화면은 실제 사용자 인증이나 서버 보안을 제공하지 않습니다. 실제 회사 정보나 개인정보는 입력하지 마세요. 자동 메일은 발송되지 않으며 초안·파일 생성까지만 지원합니다.','Data stays in this browser. Accounts and permissions are previews, not secure authentication. Do not enter real company or personal data. Email is generated as a draft, never sent automatically.')+'</p></div><div class="help-block"><strong>'+ui('웹앱 설치와 백업','Installation and backup')+'</strong><p>'+ui('지원 브라우저의 주소창 설치 버튼으로 앱을 설치할 수 있습니다. 기본 화면은 오프라인에서도 열립니다. 지도는 좌표 기반 도식이며 실제 지도 서비스는 아닙니다.','Install with your browser’s install control. The app shell works offline. Maps are coordinate diagrams, not a live map service.')+'</p></div><div class="form-actions"><button data-app-action="import">'+ui('백업 불러오기','Import backup')+'</button><button class="primary" data-app-action="backup">'+ui('데이터 백업','Export backup')+'</button></div>');}
function exportBackup(){if(!canExportBackup()){toast(ui('데이터 백업 권한이 없습니다.','No backup permission.'));return;}downloadFile(new Blob([JSON.stringify({app:'Power Desk',version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:'application/json'}),'power-desk-backup-'+today()+'.json');toast(ui('데이터 백업 파일을 저장했습니다.','Backup downloaded.'));}
function quickSearch(){showAppDialog(ui('화면 빠른 이동','Quick navigation'),'<input type="search" id="quick-nav-input" aria-label="'+ui('화면 검색','Search screens')+'" placeholder="'+ui('일정, 연락처, 지도…','Schedule, contacts, map…')+'"><div id="quick-nav-results" class="quick-nav-results"></div>');const input=document.querySelector('#quick-nav-input');const show=()=>{document.querySelector('#quick-nav-results').innerHTML=Object.entries(titles).filter(([key,label])=>(cloudMode||canOpen(key))&&(label+' '+(enText.get(label)||'')).toLowerCase().includes(input.value.trim().toLowerCase())).map(([key,label])=>'<button data-app-action="quick-go" data-target="'+key+'">'+h(language==='en'?enText.get(label)||label:label)+icon('arrow')+'</button>').join('');};input.addEventListener('input',show);show();input.focus();}
function setupApp(){
  enText.set('대시보드','Dashboard');enText.set('본문 바로가기','Skip to content');enText.set('브라우저에 저장됩니다','Saved in this browser');enText.set('엔지니어 운영팀','Operations team');enText.set('화면 빠른 이동','Quick navigation');enText.set('웹앱 안내','App guide');enText.set('인터랙티브 프로토타입','Interactive prototype');enText.set('샘플 데이터 · 변경 내용은 이 브라우저에만 저장됩니다.','Sample data · Changes are saved only in this browser.');enText.set('이용 안내','App guide');
  document.addEventListener('click',e=>{const b=e.target.closest('[data-app-action]');if(!b)return;const action=b.dataset.appAction;if(action==='navigate')navigateTo(b.dataset.target);if(action==='quick-go'){document.querySelector('#app-dialog').close();navigateTo(b.dataset.target);}if(action==='search')quickSearch();if(action==='help')appHelp();if(action==='backup')exportBackup();if(action==='close-dialog')document.querySelector('#app-dialog').close();if(action==='import'&&role==='admin')document.querySelector('#backup-file').click();if(action==='menu'){const open=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',String(open));}});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,select,textarea,[contenteditable]')&&!editor.open&&!document.querySelector('#app-dialog').open){e.preventDefault();quickSearch();}if(e.key==='Escape')document.body.classList.remove('menu-open');});
  document.querySelector('#backup-file').addEventListener('change',async e=>{const file=e.target.files[0];if(role!=='admin'){e.target.value='';return;}if(!file)return;try{if(file.size>5*1024*1024)throw new Error('size');const raw=JSON.parse(await file.text());const candidate=raw.state;if((raw.app!=='Power Desk'&&raw.app!=='Engineer Desk')||!candidate||!['slots','people','accounts','contacts','absences','changes','notices','log'].every(k=>Array.isArray(candidate[k]))||!candidate.accounts.some(a=>a.role==='admin')||!candidate.screenAccess||Object.values(candidate).some(v=>Array.isArray(v)&&v.some(r=>!r||typeof r!=='object')))throw new Error('format');if(window.PowerDeskCapacity)window.PowerDeskCapacity.normalizeOverrides(candidate.capacityOverrides||[]);showAppDialog(ui('백업 불러오기','Import backup'),'<p>'+ui('현재 브라우저의 데이터를 선택한 백업으로 교체합니다. 먼저 현재 데이터를 백업하는 것을 권장합니다.','This will replace browser data. Export your current data first.')+'</p><div class="form-actions"><button data-app-action="backup">'+ui('현재 데이터 백업','Back up current data')+'</button><button id="confirm-import" class="primary">'+ui('백업으로 교체','Replace data')+'</button></div>');document.querySelector('#confirm-import').addEventListener('click',async ()=>{if(role!=='admin')return;state=candidate;if(!await save()) return;if(!cloudMode){loginAccount=candidate.accounts.find(a=>a.role==='admin').id;role='admin';}document.querySelector('#app-dialog').close();navigateTo('dashboard');toast(ui('백업을 불러왔습니다.','Backup restored.'));});}catch(err){toast(ui('올바른 Power Desk 백업 JSON 파일을 선택해 주세요.','Choose a valid Power Desk backup JSON.'));}finally{e.target.value='';}});
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(error=>console.info('Offline cache unavailable',error.message));
}

function openFieldReport(id){
  if(!canOpen('fieldMap')||!canOpen('schedule'))return;const report=(state.fieldReports||[]).find(r=>r.id===id);if(!report){toast(mapText('등록 내역을 찾지 못했습니다.','Registration not found.'));return;}const config=window.EngineerDeskData.visitTypes[report.type];const person=state.people.find(p=>p.id===report.person);const rows=[[mapText('등록자','Registrant'),personName(person)],[mapText('방문 유형','Visit type'),report.type],[config?mapText(...config.title):mapText('업무명','Work title'),report.name],[mapText('업무 기간','Work period'),dateRangeLabel(report.date,report.endDate||report.date)],[mapText('시작 시각','Start time'),report.time],[mapText('하루 업무 시간','Hours per day'),report.hours+'h'],...(config?.fields||[]).filter(([key])=>report[key]!==''&&report[key]!=null).map(([key,ko,en])=>[mapText(ko,en),report[key]]),[mapText('메모','Notes'),report.notes||'—']];const point=coordinates(report.location?.latitude,report.location?.longitude);rows.push([mapText('등록 위치','Reported location'),point?point.lat.toFixed(6)+', '+point.lng.toFixed(6):mapText('위치 미등록','No location')],[mapText('위치 기록 시각','Location captured at'),report.location?new Date(report.location.capturedAt).toLocaleString(language==='en'?'en-US':'ko-KR'):'—'],[mapText('위치 정확도','Location accuracy'),report.location?Math.round(Number(report.location.accuracy))+'m':'—']);showAppDialog(mapText('현장 등록 상세','Field registration'),(report.nameplate?.photoId?'<div class="report-photo-actions"><button type="button" data-view-nameplate="'+h(report.nameplate.photoId)+'">'+mapText('명판 사진 보기','View nameplate photo')+'</button><small>'+h(mapText('사진 연결 시리얼: ','Photo-linked serial: ')+(report.nameplate.serial||report.equipmentSerial||'—'))+'</small></div>':'')+'<p class="report-detail-note">'+mapText('이 위치는 등록 시점에 한 번 기록한 값이며 실시간 위치가 아닙니다.','This position was captured once at registration, not tracked live.')+'</p>'+rows.map(([label,value])=>'<div class="report-detail-row"><span>'+h(label)+'</span><strong>'+h(value)+'</strong></div>').join(''));
}
window.addEventListener('storage',event=>{if(window.PowerDeskCloud?.enabled||event.key!==storageKey)return;state=window.EngineerDeskData.normalize(load());if(!editor.open)render();else toast(mapText('다른 화면의 등록 내용이 반영되었습니다.','Registrations from another screen have been loaded.'));});
document.addEventListener('click',async event=>{const button=event.target.closest('[data-report-detail]');if(button)openFieldReport(button.dataset.reportDetail);});

document.addEventListener('change',async event=>{const accountId=event.target.dataset?.scheduleAccount;if(!accountId||role!=='admin')return;const account=state.accounts.find(a=>a.id===accountId);if(!account)return;if(account.role==='none'||account.accountEnabled===false){render();return;}account.showOnSchedule=event.target.checked;syncAdminAccountPerson(account);state=window.EngineerDeskData.normalize(state);if(!await save()) return;render();toast(mapText(accountName(account)+(account.showOnSchedule?' 님을 일정·부하율에 표시합니다.':' 님의 일정·부하율 표시를 해제했습니다.'),accountName(account)+(account.showOnSchedule?' is included in schedules.':' is hidden from schedules.')));});

function m365UiError(error){const code=error?.code||error?.errorCode||'';if(['NOT_CONFIGURED','INVALID_CONFIG','CONFIG_UNAVAILABLE'].includes(code))return mapText('조직의 공개 Tenant ID와 Client ID 연결 설정이 필요합니다. 암호나 클라이언트 시크릿은 입력하지 않습니다.','Configure the organization’s public tenant/client IDs. Do not enter passwords or client secrets.');if(['DIRECTORY_PERMISSION_REQUIRED','DIRECTORY_CONSENT_REQUIRED','GRAPH_FORBIDDEN','SIGN_IN_REQUIRED'].includes(code))return mapText('M365 연결과 Microsoft Graph User.Read.All 권한을 확인하세요. 조직 관리자 승인이 필요할 수 있습니다.','Check Microsoft sign-in and delegated User.Read.All permissions. Tenant administrator consent may be required.');if(code==='INVALID_COMPANIES')return mapText('한화파워 회사명 항목을 한 개 이상 선택하세요.','Select at least one Hanwha Power company alias.');if(code==='POPUP_BLOCKED')return mapText('Microsoft 로그인 팝업을 허용한 뒤 다시 연결하세요.','Allow the Microsoft sign-in popup and reconnect.');if(code==='SIGN_IN_CANCELLED')return mapText('M365 연결을 취소했습니다.','Microsoft sign-in was cancelled.');return mapText('M365 작업을 완료하지 못했습니다. 연결 설정·권한·네트워크를 확인하세요.','Microsoft 365 operation failed. Check public configuration, permissions and connectivity.')+(code?' ('+h(code)+')':'');}
function openM365Settings(){if(cloudMode){toast(ui("Azure 회사 계정 로그인을 사용합니다. 조직 검색은 별도 설정 전까지 제공하지 않습니다.","Azure corporate sign-in is active. Directory search is unavailable until separately configured."));return;}if(role!=='admin')return;const api=window.PowerDeskM365;const cfg=api?.getConfig?.()||{tenantId:'',clientId:'',companyNames:['한화파워','Hanwha Power','Hanwha Power Co., Ltd.','한화파워시스템','Hanwha Power Systems'],redirectUriAbsolute:new URL('./auth.html',location.href).href};const aliases=['한화파워','Hanwha Power','Hanwha Power Co., Ltd.','한화파워시스템','Hanwha Power Systems'];showAppDialog(mapText('M365 연결 설정','M365 connection settings'),'<p class="registry-note">'+mapText('조직이 승인한 Power Desk용 Entra 앱의 공개 식별자만 입력합니다. 이 설정만으로 권한이 부여되지는 않습니다.','Use public identifiers for the organization-approved Power Desk Entra app. This configuration does not grant permissions.')+'</p><form id="m365-settings-form"><div class="form-grid"><label class="field full">Tenant ID<input id="m365-tenant" type="text" value="'+h(cfg.tenantId)+'" placeholder="00000000-0000-0000-0000-000000000000" autocomplete="off"></label><label class="field full">Client ID<input id="m365-client" type="text" value="'+h(cfg.clientId)+'" placeholder="00000000-0000-0000-0000-000000000000" autocomplete="off"></label></div><fieldset class="m365-company-fields"><legend>'+mapText('한화파워 회사명 필터','Hanwha Power company filters')+'</legend>'+aliases.map(alias=>'<label class="permission"><input type="checkbox" name="m365Company" value="'+h(alias)+'"'+(cfg.companyNames.includes(alias)?' checked':'')+'>'+h(alias)+'</label>').join('')+'</fieldset><p class="registry-note">SPA Redirect URI<br><strong>'+h(cfg.redirectUriAbsolute)+'</strong><br>'+mapText('Microsoft Graph 위임 권한: User.Read, User.Read.All. 조직 관리자 승인과 SPA 리디렉션 등록이 필요합니다.','Delegated permissions: User.Read and User.Read.All. Administrator consent and an Entra SPA redirect registration are required.')+'</p><p id="m365-settings-status" class="registry-note" role="status"></p><div class="form-actions"><button type="submit" class="primary">'+mapText('설정 저장','Save settings')+'</button></div></form>');document.querySelector('#m365-settings-form').addEventListener('submit',async event=>{event.preventDefault();const status=document.querySelector('#m365-settings-status');if(!api){status.textContent=mapText('M365 연결 모듈이 아직 로드되지 않았습니다.','The M365 connector is not loaded.');return;}try{api.configure({tenantId:document.querySelector('#m365-tenant').value,clientId:document.querySelector('#m365-client').value,companyNames:[...document.querySelectorAll('[name=m365Company]:checked')].map(e=>e.value)});status.textContent=mapText('연결 설정을 확인하고 있습니다…','Checking public configuration…');const ready=await api.ready();status.textContent=ready?mapText('설정을 저장했습니다. M365 사용자 등록에서 연결 버튼을 누르세요.','Settings saved. Use the sign-in button in M365 user registration.'):mapText('M365는 비활성 상태입니다. 실제 연결을 위해 조직 앱 식별자가 필요합니다.','M365 is disabled. Organization app identifiers are required.');}catch(error){status.textContent=m365UiError(error);}});}
function openM365UserPicker(){if(cloudMode)return openManualUserRegistration();if(role!=='admin')return;const api=window.PowerDeskM365;let results=[],selected=null,readyForSignIn=false;showAppDialog(mapText('한화파워 M365 사용자 등록','Register Hanwha Power M365 user'),'<p class="registry-note">'+mapText('M365에서 한화파워 소속이 확인되는 계정을 검색·선택합니다. 이름이나 UPN을 임의로 새로 만들어 등록하지 않습니다.','Search and select an account verified as Hanwha Power in Microsoft 365. Names and UPNs are not manually invented.')+'</p><div class="m365-toolbar"><button type="button" id="m365-signin" disabled>'+mapText('M365 연결','Connect M365')+'</button><button type="button" id="m365-open-settings">'+mapText('연결 설정','Connection settings')+'</button></div><p id="m365-picker-status" class="registry-note" role="status">'+mapText('연결 설정을 확인하고 있습니다…','Checking public configuration…')+'</p><div class="m365-search-row"><input id="m365-search" type="search" aria-label="'+mapText('M365 인원 검색','Search M365 users')+'" placeholder="'+mapText('이름 또는 회사 UPN · 2자 이상','Name or company UPN · at least 2 characters')+'"><button type="button" id="m365-search-button" disabled>'+mapText('검색','Search')+'</button></div><label class="field">'+mapText('M365 인원 선택','Select M365 user')+'<select id="m365-result" disabled><option value="">'+mapText('M365 연결 후 검색하세요','Connect to M365 and search')+'</option></select></label><div id="m365-selected-profile" class="registry-note"></div><div class="form-grid"><label class="field">'+mapText('Power Desk 역할','Power Desk role')+'<select id="m365-role">'+options(Object.entries(roles),'engineer')+'</select></label><label class="field">'+mapText('일정 그룹','Schedule group')+'<select id="m365-group">'+options([['engineer',mapText('엔지니어','Engineer')],['office',mapText('사무직','Office')]],'engineer')+'</select></label><label class="field">'+mapText('주간 가용 시간','Weekly capacity')+'<input id="m365-capacity" type="number" min="0" max="168" step="0.01" value="40"></label><label class="permission"><input id="m365-show-schedule" type="checkbox">'+mapText('일정·부하율 표시','Show schedule / utilization')+'</label></div><div class="form-actions"><button type="button" id="m365-register" class="primary" disabled>'+mapText('사용자 등록','Register user')+'</button></div>');const status=document.querySelector('#m365-picker-status'),connect=document.querySelector('#m365-signin'),searchButton=document.querySelector('#m365-search-button'),select=document.querySelector('#m365-result'),register=document.querySelector('#m365-register');document.querySelector('#m365-open-settings').addEventListener('click',()=>{document.querySelector('#app-dialog').close();openM365Settings();});if(api)api.ready().then(ready=>{readyForSignIn=ready;connect.disabled=!ready;status.textContent=ready?mapText('M365 연결 버튼을 눌러 로그인·조회 권한을 확인하세요.','Sign in with the M365 button to authorize directory lookup.'):mapText('M365 미연결 · 먼저 조직 앱의 Tenant ID와 Client ID를 설정하세요.','M365 is not connected. Configure the organization app tenant/client IDs first.');}).catch(error=>status.textContent=m365UiError(error));else status.textContent=mapText('M365 연결 모듈을 불러오지 못했습니다.','The M365 connector is unavailable.');connect.addEventListener('click',()=>{if(!api||!readyForSignIn)return;connect.disabled=true;status.textContent=mapText('Microsoft 로그인과 권한을 확인하고 있습니다…','Checking Microsoft sign-in and consent…');api.signIn().then(account=>{status.textContent=mapText('연결됨: ','Connected: ')+account.username;searchButton.disabled=false;}).catch(error=>{status.textContent=m365UiError(error);searchButton.disabled=true;}).finally(()=>connect.disabled=false);});searchButton.addEventListener('click',async()=>{searchButton.disabled=true;register.disabled=true;selected=null;try{status.textContent=mapText('한화파워 소속 인원을 검색하고 있습니다…','Searching Hanwha Power members…');results=await api.searchUsers(document.querySelector('#m365-search').value);select.innerHTML='<option value="">'+mapText('계정을 선택하세요','Choose an account')+'</option>'+results.map((user,index)=>'<option value="'+index+'">'+h(user.displayName+' · '+user.userPrincipalName)+'</option>').join('');select.disabled=!results.length;status.textContent=mapText(results.length+'명 조회됨 · 회사명과 조직 계정이 확인되는 인원만 표시합니다.',results.length+' results · Only eligible company members are shown.');}catch(error){status.textContent=m365UiError(error);select.innerHTML='<option value="">'+mapText('검색 결과 없음','No search results')+'</option>';select.disabled=true;}finally{searchButton.disabled=false;}});select.addEventListener('change',()=>{selected=select.value===''?null:results[Number(select.value)];register.disabled=!selected;const detail=document.querySelector('#m365-selected-profile');detail.textContent=selected?[selected.displayName,selected.userPrincipalName,selected.companyName,selected.department,selected.jobTitle].filter(Boolean).join(' · '):'';if(selected){const existing=state.accounts.find(a=>a.m365Id===selected.id||a.email?.toLowerCase()===selected.userPrincipalName.toLowerCase()||a.email?.toLowerCase()===selected.mail.toLowerCase());if(existing){document.querySelector('#m365-role').value=existing.role;document.querySelector('#m365-group').value=existing.scheduleGroup||'engineer';document.querySelector('#m365-capacity').value=existing.weeklyCapacity??40;document.querySelector('#m365-show-schedule').checked=existing.showOnSchedule===true;}}});register.addEventListener('click',async ()=>{if(!selected||!api?.isEligible(selected)||!selected.id||!selected.displayName||!selected.userPrincipalName){status.textContent=mapText('M365에서 확인한 한화파워 계정을 선택하세요.','Select a verified Hanwha Power M365 account.');return;}const capacity=Number(document.querySelector('#m365-capacity').value);if(!Number.isFinite(capacity)||capacity<0||capacity>168){status.textContent=mapText('주간 가용 시간을 확인하세요.','Check weekly capacity.');return;}const existing=state.accounts.find(a=>a.m365Id===selected.id||a.email?.toLowerCase()===selected.userPrincipalName.toLowerCase()||a.email?.toLowerCase()===selected.mail.toLowerCase());const account={...existing,id:existing?.id||'m365-'+selected.id,m365Id:selected.id,source:'m365',name:selected.displayName,nameKo:selected.displayName,nameEn:selected.displayName,email:selected.userPrincipalName.toLowerCase(),mail:selected.mail,companyName:selected.companyName,department:selected.department,jobTitle:selected.jobTitle,accountEnabled:selected.accountEnabled,role:document.querySelector('#m365-role').value,scheduleGroup:document.querySelector('#m365-group').value,weeklyCapacity:capacity,showOnSchedule:document.querySelector('#m365-show-schedule').checked};if(existing)state.accounts=state.accounts.map(a=>a.id===existing.id?account:a);else state.accounts.push(account);state=window.EngineerDeskData.normalize(state);state.log.unshift({name:account.name,role:account.role,time:new Date().toLocaleString(language==='en'?'en-US':'ko-KR')});if(await save()){document.querySelector('#app-dialog').close();render();toast(mapText('M365 사용자 정보를 등록했습니다.','M365 user registered.'));}else status.textContent=mapText('브라우저에 저장하지 못했습니다.','Could not save in the browser.');});}

let reportPhotoRequest=0,reportPhotoObjectURL='';async function viewNameplatePhoto(id){if(!canOpen('fieldMap')||!canOpen('schedule'))return;const request=++reportPhotoRequest;showAppDialog(mapText('명판 사진','Nameplate photo'),'<p id="photo-view-status" class="registry-note">'+mapText(cloudMode?'서버에 저장된 사진을 불러오고 있습니다…':'이 기기에 저장된 사진을 불러오고 있습니다…',cloudMode?'Loading the photo from the server…':'Loading the photo saved in this browser…')+'</p><div id="report-photo-content"></div>');try{const item=await window.PowerDeskMedia.get(id);if(request!==reportPhotoRequest||!document.querySelector('#app-dialog').open||!document.querySelector('#report-photo-content'))return;if(!item?.blob){document.querySelector('#photo-view-status').textContent=mapText('이 기기에 사진 파일이 없습니다. 사진은 등록한 기기의 브라우저에 저장됩니다.','The photo is not on this device. Photos are stored in the browser where they were registered.');return;}if(reportPhotoObjectURL)URL.revokeObjectURL(reportPhotoObjectURL);reportPhotoObjectURL=URL.createObjectURL(item.blob);const target=document.querySelector('#report-photo-content');const image=document.createElement('img');image.className='report-nameplate-image';image.alt=mapText('저장된 장비 명판 사진','Saved equipment nameplate');image.src=reportPhotoObjectURL;target.append(image);const link=document.createElement('a');link.className='mobile-link';link.href=reportPhotoObjectURL;link.download='power-desk-nameplate.jpg';link.textContent=mapText('사진 내려받기','Download photo');target.append(link);document.querySelector('#photo-view-status').textContent=mapText('이 브라우저에 저장된 명판 사진입니다.','Nameplate photo saved in this browser.');}catch(error){if(request===reportPhotoRequest&&document.querySelector('#photo-view-status'))document.querySelector('#photo-view-status').textContent=mapText('사진 저장소를 열지 못했습니다. 브라우저 저장 권한을 확인하세요.','Could not open photo storage. Check browser storage permissions.');}}
document.addEventListener('click',async event=>{const button=event.target.closest('[data-view-nameplate]');if(button)viewNameplatePhoto(button.dataset.viewNameplate);});document.querySelector('#app-dialog').addEventListener('close',()=>{reportPhotoRequest++;if(reportPhotoObjectURL){URL.revokeObjectURL(reportPhotoObjectURL);reportPhotoObjectURL='';}});
setupApp();
render();


function openCapacityEditor(personId){if(cloudMode)return openCloudCapacityEditor(personId);if(role!=="admin")return;const api=window.PowerDeskCapacity;if(!api){toast(ui("가용 시간 편집 모듈을 불러오지 못했습니다.","Capacity editor unavailable."));return;}api.open({openDialog:showAppDialog,getState:()=>state,commit:next=>{if(role!=="admin")return false;const previous=state;state=next;try{window.EngineerDeskData.write(state);return true;}catch(e){state=previous;toast(e.message);return false;}},canAdmin:()=>role==="admin",staff:state.people.filter(availability),personId,...(()=>{const p=state.people.find(row=>row.id===personId)||state.people.filter(availability)[0];const days=countryApi()?.rule(p?.country).workdays||[1,2,3,4,5];return {start:addDays(week,Math.min(...days)),end:addDays(week,Math.max(...days))};})(),language,onSaved:()=>{render();toast(ui("날짜별 가용 시간을 반영했습니다.","Daily available capacity updated."));}});}

// Azure dialogs intentionally await committed server state, including capacity edits.
function openManualUserRegistration(){if(role!=='admin')return;showAppDialog(ui('회사 계정 직접 등록','Register corporate account'),'<p class="registry-note">정확한 회사 로그인 이메일(UPN)을 입력하세요. 계정이 실제로 존재하는지는 로그인 시 회사 인증에서 확인됩니다. 조직 검색 권한은 필요하지 않습니다.</p><form id="manual-account-form"><div class="form-grid">'+field('nameKo','이름 (한국어)','','text','required maxlength=100')+field('nameEn','Name (English)','','text','maxlength=100')+field('email','회사 로그인 이메일 (UPN)','','email','required')+'<label class="field">역할<select name="role"><option value="office">사무직</option><option value="engineer">엔지니어</option><option value="viewer">뷰어</option><option value="admin">관리자</option></select></label><label class="field">근무 국가<select name="country"><option value="">미지정</option>'+countryCodes.map(c=>'<option value="'+c+'">'+h(countryLabel(c))+'</option>').join('')+'</select></label><label class="field">조회 범위<select name="viewScope"><option value="all">전체 국가</option>'+countryCodes.map(c=>'<option value="'+c+'">'+h(countryLabel(c))+'</option>').join('')+'</select></label><label class="permission"><input name="showOnSchedule" type="checkbox" checked>일정·부하율 표시</label></div><p id="manual-account-error" role="alert"></p><div class="form-actions"><button type="submit" class="primary">등록</button></div></form>');document.querySelector('#manual-account-form').addEventListener('submit',async e=>{e.preventDefault();const values=Object.fromEntries(new FormData(e.target)),upn=String(values.email||'').trim().toLowerCase();if(!/^[^\s@]+@hanwha\.com$/.test(upn)||state.accounts.some(a=>String(a.email).toLowerCase()===upn)){document.querySelector('#manual-account-error').textContent='중복되지 않은 정확한 @hanwha.com 회사 UPN을 입력하세요.';return;}const id=crypto.randomUUID(),account={...values,id,email:upn,name:values.nameKo,source:'manual',accountEnabled:true,showOnSchedule:values.showOnSchedule==='on',weeklyCapacity:40,scheduleGroup:values.role==='engineer'?'engineer':'office'};state.accounts.push(account);state.people.push({id:'staff-'+id,accountId:id,name:account.name,nameKo:account.nameKo,nameEn:account.nameEn||account.name,status:'활성',engineer:account.scheduleGroup==='engineer'?'예':'아니요',capacity:40,country:account.country,showOnSchedule:account.showOnSchedule});if(!await save())return;document.querySelector('#app-dialog').close();render();toast(ui('회사 계정을 등록했습니다.','Corporate account registered.'));});}
function openCloudCapacityEditor(personId){if(role!=='admin')return;const people=state.people.filter(availability);if(!people.length){toast('등록된 활성 직원이 없습니다.');return;}const first=people.find(p=>p.id===personId)||people[0];showAppDialog(ui('가용 시간 편집','Edit availability'),'<form id="cloud-capacity-form"><div class="form-grid"><label class="field">직원<select name="person">'+people.map(p=>'<option value="'+h(p.id)+'"'+(p.id===first.id?' selected':'')+'>'+h(personName(p))+'</option>').join('')+'</select></label><label class="field">시작일<input type="date" name="start" value="'+week+'" required></label><label class="field">종료일<input type="date" name="end" value="'+addDays(week,6)+'" required></label></div><button type="button" id="capacity-load">날짜별 편집</button><div id="cloud-capacity-days"></div><p id="cloud-capacity-error" role="alert"></p><div class="form-actions"><button type="submit" class="primary" disabled>저장</button><button type="button" id="capacity-reset" disabled>기본 가용 시간으로 복원</button></div></form>');const form=document.querySelector('#cloud-capacity-form');let selected=null;const load=()=>{const v=Object.fromEntries(new FormData(form));if(!v.start||!v.end||v.start>v.end||addDays(v.start,366)<v.end){document.querySelector('#cloud-capacity-error').textContent='시작일부터 종료일까지 최대 366일을 선택하세요.';return;}selected=v;const p=people.find(p=>p.id===v.person),days=[];for(let d=v.start;d<=v.end;d=addDays(d,1)){const override=(state.capacityOverrides||[]).find(r=>r.person===v.person&&r.date===d),working=countryApi()?.rule(p.country).workdays?.includes(new Date(d+'T00:00:00Z').getUTCDay())??true;days.push('<label class="field">'+h(d)+'<input type="number" min="0" max="24" step="0.5" data-capacity-date="'+d+'" value="'+(override?.hours??(working?Math.min(24,p.capacity/(countryApi()?.rule(p.country).workdays?.length||5)):0))+'"></label>');}document.querySelector('#cloud-capacity-days').innerHTML='<div class="form-grid">'+days.join('')+'</div>';form.querySelector('[type="submit"]').disabled=false;document.querySelector('#capacity-reset').disabled=false;};const commit=async reset=>{if(!selected)return;const fresh=Object.fromEntries(new FormData(form));if(['person','start','end'].some(k=>fresh[k]!==selected[k])){document.querySelector('#cloud-capacity-error').textContent='기간이 바뀌었습니다. 날짜별 편집을 다시 누르세요.';return;}const rows=[...form.querySelectorAll('[data-capacity-date]')].map(el=>({person:selected.person,date:el.dataset.capacityDate,hours:Number(el.value)}));if(rows.some(r=>!Number.isFinite(r.hours)||r.hours<0||r.hours>24))return;state.capacityOverrides=(state.capacityOverrides||[]).filter(r=>!(r.person===selected.person&&r.date>=selected.start&&r.date<=selected.end));if(!reset)state.capacityOverrides.push(...rows);if(!await save())return;document.querySelector('#app-dialog').close();render();toast('가용 시간을 저장했습니다.');};document.querySelector('#capacity-load').onclick=load;form.onsubmit=async e=>{e.preventDefault();await commit(false);};document.querySelector('#capacity-reset').onclick=async()=>await commit(true);load();}
