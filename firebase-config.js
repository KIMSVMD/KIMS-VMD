/* Firebase 설정값
   - Firebase 콘솔 → 프로젝트 설정(톱니바퀴) → 일반 → 내 앱(웹 앱) → SDK 설정 및 구성 → "구성(Config)" 값을 그대로 옮겨 적기
   - 값이 비어 있으면 Firebase 없이 data.js 데이터만 보여줘요
   - 이 값은 공개돼도 괜찮아요. 실제 보호는 Database / Storage 보안 규칙이 해요
   - databaseURL: Realtime Database 화면 맨 위에 보이는 주소 (지역에 따라 다름)
*/
window.FIREBASE_CONFIG = {
 apiKey: "AIzaSyCDsQnxQzLjX1imukdomHQX0FQBG2NeLnI",
 authDomain: "kims-vmd.firebaseapp.com",
 databaseURL: "https://kims-vmd-default-rtdb.firebaseio.com",
 projectId: "kims-vmd",
 storageBucket: "kims-vmd.firebasestorage.app",
 appId: "1:707081160594:web:7bad0b08fc82d11a79234b"
};

/* 관리자 로그인 이메일 (로그인 팝업에서는 비밀번호만 입력)
   - Firebase 콘솔 → Authentication → Users 에 만든 관리자 계정의 이메일과 같아야 해요 */
window.ADMIN_EMAIL = "admin@kims-vmd.com";
