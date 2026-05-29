export type Language = "KR" | "JP";

export const LANG_KEY = "preferred_lang";
export const LANGUAGE_CHANGE_EVENT = "flowerbark:language-change";

// =========================
// UI TRANSLATIONS
// =========================
const UI_TRANSLATIONS = {
  siteName: {
    KR: "꽃멍이",
    JP: "花モンイ",
  },

  navIntro: {
    KR: "센터 소개",
    JP: "センター紹介",
  },

  navBusiness: {
    KR: "사업 소개",
    JP: "事業紹介",
  },

  navCommunity: {
    KR: "게시판",
    JP: "掲示板",
  },

  navGuide: {
    KR: "이용 안내",
    JP: "利用案内",
  },

  searchPlaceholder: {
    KR: "검색어 입력",
    JP: "検索語を入力",
  },

  langKorean: {
    KR: "한국어",
    JP: "韓国語",
  },

  langJapanese: {
    KR: "日本語",
    JP: "日本語",
  },

  translating: {
    KR: "번역 중...",
    JP: "翻訳中...",
  },

  defaultUser: {
    KR: "사용자",
    JP: "ユーザー",
  },

  adminMenu: {
    KR: "관리자",
    JP: "管理者",
  },

  logout: {
    KR: "로그아웃",
    JP: "ログアウト",
  },

  login: {
    KR: "로그인",
    JP: "ログイン",
  },

  emailLabel: {
    KR: "이메일",
    JP: "メール",
  },

  phoneLabel: {
    KR: "전화번호",
    JP: "電話番号",
  },

  phonePlaceholder: {
    KR: "010-0000-0000",
    JP: "010-0000-0000",
  },

  // =========================
  // MYPAGE
  // =========================
  myPageTitle: {
    KR: "마이페이지",
    JP: "マイページ",
  },

  breadcrumbMyPage: {
    KR: "홈 > 마이페이지",
    JP: "ホーム > マイページ",
  },

  // =========================
  // PASSWORD
  // =========================
  breadcrumbPassword: {
    KR: "비밀번호 변경",
    JP: "パスワード変更",
  },

  currentPassword: {
    KR: "현재 비밀번호",
    JP: "現在のパスワード",
  },

  newPassword: {
    KR: "새 비밀번호",
    JP: "新しいパスワード",
  },

  newPasswordCheck: {
    KR: "새 비밀번호 확인",
    JP: "新しいパスワード確認",
  },

  changePassword: {
    KR: "비밀번호 변경",
    JP: "パスワード変更",
  },

  changing: {
    KR: "변경 중...",
    JP: "変更中...",
  },

  back: {
    KR: "돌아가기",
    JP: "戻る",
  },

  // =========================
  // PROFILE
  // =========================
  nicknameLabel: {
    KR: "닉네임",
    JP: "ニックネーム",
  },

  nicknameRequiredAlert: {
    KR: "닉네임을 입력해 주세요.",
    JP: "ニックネームを入力してください。",
  },

  profileSaved: {
    KR: "프로필이 수정되었습니다.",
    JP: "プロフィールが更新されました。",
  },

  profileSaveError: {
    KR: "수정 중 오류가 발생했습니다.",
    JP: "更新中にエラーが発生しました。",
  },

  saveProfile: {
    KR: "프로필 저장",
    JP: "プロフィールを保存",
  },

  saving: {
    KR: "저장 중...",
    JP: "保存中...",
  },

  deleteAccount: {
    KR: "회원 탈퇴",
    JP: "退会",
  },

  deleteAccountConfirm: {
    KR: "정말 탈퇴하시겠습니까?",
    JP: "本当に退会しますか？",
  },

  // =========================
  // PASSWORD VALIDATION
  // =========================
  passwordAllRequired: {
    KR: "모든 항목을 입력해 주세요.",
    JP: "すべての項目を入力してください。",
  },

  passwordMismatch: {
    KR: "비밀번호가 일치하지 않습니다.",
    JP: "パスワードが一致しません。",
  },

  passwordTooShort: {
    KR: "비밀번호는 최소 4자 이상이어야 합니다.",
    JP: "パスワードは4文字以上で入力してください。",
  },

  passwordChanged: {
    KR: "비밀번호가 변경되었습니다.",
    JP: "パスワードが変更されました。",
  },

  passwordChangeError: {
    KR: "비밀번호 변경 중 오류가 발생했습니다.",
    JP: "パスワード変更中にエラーが発生しました。",
  },

  // =========================
  // 🔥 FIND ID
  // =========================
  findIdTitle: {
    KR: "아이디 찾기",
    JP: "ID検索",
  },

  findId: {
    KR: "확인",
    JP: "確認",
  },

  findIdCancel: {
    KR: "취소",
    JP: "キャンセル",
  },

  findIdError: {
    KR: "일치하는 회원 정보가 없습니다.",
    JP: "一致する会員情報がありません。",
  },

  findIdResult: {
    KR: "아이디:",
    JP: "ID:",
  },

  name: {
    KR: "이름",
    JP: "名前",
  },

  phone: {
    KR: "연락처",
    JP: "電話番号",
  },

  confirm: {
    KR: "확인",
    JP: "確認",
  },

  cancel: {
    KR: "취소",
    JP: "キャンセル",
  },

  // =========================
  // 🔥 FIND PASSWORD
  // =========================
  findPasswordTitle: {
    KR: "비밀번호 찾기",
    JP: "パスワード検索",
  },

  resetMethod: {
    KR: "재설정 방법",
    JP: "再設定方法",
  },

  emailLink: {
    KR: "이메일 링크",
    JP: "メールリンク",
  },

  smsAuth: {
    KR: "문자 인증",
    JP: "SMS認証",
  },

  tempPasswordSent: {
    KR: "임시 비밀번호가 이메일로 발송되었습니다.",
    JP: "仮パスワードをメールで送信しました。",
  },

  findPasswordError: {
    KR: "일치하는 회원 정보가 없습니다.",
    JP: "一致する会員情報がありません。",
  },

  emailOrPhoneRequired: {
    KR: "이메일 또는 전화번호를 입력해 주세요.",
    JP: "メールまたは電話番号を入力してください。",
  },

  // =========================
  // 🔥 DUPLICATE CHECK (추가)
  // =========================
  idRequired: {
    KR: "아이디를 입력해 주세요.",
    JP: "IDを入力してください。",
  },

  checking: {
    KR: "확인 중...",
    JP: "確認中...",
  },

  available: {
    KR: "사용 가능",
    JP: "使用可能",
  },

  unavailable: {
    KR: "사용 불가",
    JP: "使用不可",
  },

  checkDuplicate: {
    KR: "중복 확인",
    JP: "重複チェック",
  },

  checkUsernameRequired: {
    KR: "아이디를 입력해 주세요.",
    JP: "IDを入力してください。",
  },

  // =========================
  // MAIN PAGE — 배너
  // =========================
  bannerGuideBadge: { KR: "이용안내", JP: "利用案内" },
  bannerGuideTitle: { KR: "따뜻한 기술로", JP: "温かい技術で" },
  bannerGuideHighlight: { KR: "어르신과 함께", JP: "ご高齢の方と共に" },
  bannerGuideDesc: { KR: "합니다", JP: "します" },
  bannerGuideButton: { KR: "이용 안내 보러가기 →", JP: "利用案内を見る →" },

  bannerDiaryBadge: { KR: "AI 일기 서비스", JP: "AI日記サービス" },
  bannerDiaryTitle: { KR: "오늘 하루를 기록하면", JP: "今日一日を記録すると" },
  bannerDiaryHighlight: { KR: "AI가 추억으로", JP: "AIが思い出として" },
  bannerDiaryDesc: { KR: "요약해 드려요", JP: "まとめてくれます" },
  bannerDiaryButton: { KR: "일기 쓰러 가기 →", JP: "日記を書きに行く →" },

  bannerGameBadge: { KR: "미니게임 오픈", JP: "ミニゲームオープン" },
  bannerGameTitle: { KR: "두뇌 건강을 위한", JP: "脳の健康のための" },
  bannerGameHighlight: { KR: "미니게임", JP: "ミニゲーム" },
  bannerGameDesc: { KR: "을 즐겨보세요", JP: "を楽しんでください" },
  bannerGameButton: { KR: "게임 입장하기 →", JP: "ゲームに入る →" },

  bannerChatbotBadge: { KR: "AI 챗봇 상담", JP: "AIチャットボット相談" },
  bannerChatbotTitle: { KR: "궁금한 점을 물어보세요", JP: "気になることを聞いてみてください" },
  bannerChatbotHighlight: { KR: "AI가 실시간으로", JP: "AIがリアルタイムで" },
  bannerChatbotDesc: { KR: "답변해 드립니다", JP: "お答えします" },
  bannerChatbotButton: { KR: "대화 시작하기 →", JP: "会話を始める →" },

  // =========================
  // MAIN PAGE — 서비스 카드
  // =========================
  mainServices: { KR: "FlowerBark 주요 서비스", JP: "FlowerBark 主要サービス" },

  serviceCommunityTitle: { KR: "커뮤니티", JP: "コミュニティ" },
  serviceCommunityDesc: { KR: "다양한 정보를 공유하고 소통하는 공간입니다.", JP: "様々な情報を共有し交流する空間です。" },
  serviceCommunityButton: { KR: "게시판 이동 →", JP: "掲示板へ →" },

  serviceDiaryTitle: { KR: "AI 일기 작성", JP: "AI日記作成" },
  serviceDiaryDesc: { KR: "오늘 하루를 기록하면 AI가 소중한 추억으로 요약해 드려요.", JP: "今日一日を記録するとAIが大切な思い出にまとめてくれます。" },
  serviceDiaryButton: { KR: "일기 쓰기 →", JP: "日記を書く →" },

  serviceGameTitle: { KR: "미니게임", JP: "ミニゲーム" },
  serviceGameDesc: { KR: "Temporalis Online 대기실에서 게임을 즐겨보세요.", JP: "Temporalis Onlineの待合室でゲームをお楽しみください。" },
  serviceGameButton: { KR: "입장하기 →", JP: "入場する →" },

  serviceChatbotTitle: { KR: "AI 챗봇", JP: "AIチャットボット" },
  serviceChatbotDesc: { KR: "궁금한 점을 묻고 AI와 실시간으로 대화를 나눠보세요.", JP: "気になることを聞いてAIとリアルタイムで会話しましょう。" },
  serviceChatbotButton: { KR: "대화 시작 →", JP: "会話を始める →" },

  // =========================
  // COMMUNITY PAGE
  // =========================
  board: { KR: "게시판", JP: "掲示板" },
  breadcrumbBoard: { KR: "홈 > 게시판", JP: "ホーム > 掲示板" },
  community: { KR: "커뮤니티", JP: "コミュニティ" },
  news: { KR: "뉴스", JP: "ニュース" },
  search: { KR: "검색", JP: "検索" },
  writePost: { KR: "글쓰기", JP: "投稿する" },
  like: { KR: "좋아요", JP: "いいね" },
  comments: { KR: "댓글", JP: "コメント" },
  views: { KR: "조회", JP: "閲覧" },
  loading: { KR: "불러오는 중...", JP: "読み込み中..." },
  noPosts: { KR: "게시글이 없습니다.", JP: "投稿がありません。" },
  searchInputLong: { KR: "검색어를 입력하세요", JP: "検索語を入力" },

  // =========================
  // MAIN PAGE — 뉴스
  // =========================
  newsAndUpdates: { KR: "뉴스 및 소식", JP: "ニュース・お知らせ" },
  newsDescription: { KR: "센터의 새로운 소식과 유용한 정보를 전달해 드립니다.", JP: "センターの新しいお知らせと有用な情報をお届けします。" },
  viewAll: { KR: "전체보기 +", JP: "すべて見る +" },
  noNews: { KR: "등록된 뉴스가 없습니다.", JP: "登録されたニュースがありません。" },

  // =========================
  // DIARY PAGE
  // =========================
  myDiary: { KR: "내 일기", JP: "私の日記" },
  diaryDescription: { KR: "로그인한 계정으로 작성한 일기만 표시됩니다.", JP: "ログインしたアカウントで作成した日記のみ表示されます。" },
  writeDiary: { KR: "일기 쓰기", JP: "日記を書く" },
  loginRequired: { KR: "로그인이 필요합니다.", JP: "ログインが必要です。" },
  diaryLoginDescription: { KR: "일기는 개인 기록이므로 로그인 후 확인할 수 있습니다.", JP: "日記は個人記録のため、ログイン後に確認できます。" },
  loginAction: { KR: "로그인하기", JP: "ログインする" },
  diaryLoadError: { KR: "일기 목록을 불러오지 못했습니다.", JP: "日記一覧を読み込めませんでした。" },
  noDiaries: { KR: "아직 작성한 일기가 없습니다.", JP: "まだ日記がありません。" },
  firstDiaryHint: { KR: "첫 기록을 남겨보세요.", JP: "最初の記録を残してみましょう。" },
  firstDiary: { KR: "첫 일기 쓰기", JP: "最初の日記を書く" },
  view: { KR: "자세히 보기", JP: "詳しく見る" },

  // =========================
  // 🔥 SIGNUP (추가)
  // =========================
  signup: {
    KR: "회원가입",
    JP: "会員登録",
  },

  nameLabel: {
    KR: "이름",
    JP: "名前",
  },

  idLabel: {
    KR: "아이디",
    JP: "ID",
  },

  passwordLabel: {
    KR: "비밀번호",
    JP: "パスワード",
  },

  passwordConfirmLabel: {
    KR: "비밀번호 확인",
    JP: "パスワード確認",
  },

  signupSuccess: {
    KR: "회원가입이 완료되었습니다.",
    JP: "会員登録が完了しました。",
  },

  signupError: {
    KR: "회원가입 중 오류가 발생했습니다.",
    JP: "会員登録中にエラーが発生しました。",
  },

  signingUp: {
    KR: "가입중...",
    JP: "登録中...",
  },

  duplicateUsername: {
    KR: "이미 존재하는 아이디입니다.",
    JP: "既に存在するIDです。",
  },

  duplicatePhone: {
    KR: "이미 등록된 전화번호입니다.",
    JP: "既に登録された電話番号です。",
  },

  duplicateEmail: {
    KR: "이미 등록된 이메일입니다.",
    JP: "既に登録されたメールです。",
  },
} as const;

// =========================
// TYPE
// =========================
export type TranslationKey = keyof typeof UI_TRANSLATIONS;

// =========================
// SAFE TRANSLATION
// =========================
export const t = (key: TranslationKey, lang: Language) => {
  return UI_TRANSLATIONS[key]?.[lang] ?? "";
};

// =========================
// LANGUAGE STORAGE
// =========================
export const getSavedLanguage = (): Language => {
  if (typeof window === "undefined") return "KR";

  const saved = localStorage.getItem(LANG_KEY);
  return saved === "JP" ? "JP" : "KR";
};

export const setSavedLanguage = (lang: Language) => {
  localStorage.setItem(LANG_KEY, lang);

  // CustomEvent를 사용하여 lang 값을 전달
  window.dispatchEvent(
    new CustomEvent(LANGUAGE_CHANGE_EVENT, {
      detail: { lang }, // 이벤트 리스너에서 e.detail.lang으로 접근 가능
    })
  );
};

// =========================
// REALTIME DOM TRANSLATION
// =========================
export const applyFixedTranslations = (
  lang: Language,
  root: ParentNode = document
) => {
  root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n as TranslationKey | undefined;
    if (!key || !UI_TRANSLATIONS[key]) return;

    el.textContent = UI_TRANSLATIONS[key][lang];
  });

  root
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "[data-i18n-placeholder]"
    )
    .forEach((el) => {
      const key = el.dataset.i18nPlaceholder as TranslationKey | undefined;
      if (!key || !UI_TRANSLATIONS[key]) return;

      el.placeholder = UI_TRANSLATIONS[key][lang];
    });
};