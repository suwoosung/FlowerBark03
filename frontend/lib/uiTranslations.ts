export type Language = "KR" | "JP";

export const LANG_KEY = "preferred_lang";
export const LANGUAGE_CHANGE_EVENT = "flowerbark:language-change";

const UI_TRANSLATIONS = {
  siteName: { KR: "꽃멍이", JP: "花モンイ" },
  navIntro: { KR: "센터 소개", JP: "センター紹介" },
  navBusiness: { KR: "사업 소개", JP: "事業紹介" },
  navCommunity: { KR: "게시판", JP: "掲示板" },
  navGuide: { KR: "이용 안내", JP: "利用案内" },
  searchPlaceholder: { KR: "검색어 입력", JP: "検索語を入力" },
  langKorean: { KR: "한국어", JP: "韓国語" },
  langJapanese: { KR: "日本語", JP: "日本語" },
  translating: { KR: "번역 중...", JP: "翻訳中..." },
  defaultUser: { KR: "사용자", JP: "ユーザー" },
  adminMenu: { KR: "관리자", JP: "管理者" },
  logout: { KR: "로그아웃", JP: "ログアウト" },
  login: { KR: "로그인", JP: "ログイン" },
  terms: { KR: "이용약관", JP: "利用規約" },
  privacy: { KR: "개인정보처리방침", JP: "個人情報処理方針" },
  contact: { KR: "문의하기", JP: "お問い合わせ" },
  board: { KR: "게시판", JP: "掲示板" },
  breadcrumbBoard: { KR: "홈 > 게시판", JP: "ホーム > 掲示板" },
  community: { KR: "커뮤니티", JP: "コミュニティ" },
  news: { KR: "뉴스", JP: "ニュース" },
  searchInputLong: { KR: "검색어를 입력하세요", JP: "検索語を入力してください" },
  search: { KR: "검색", JP: "検索" },
  writePost: { KR: "글쓰기", JP: "投稿する" },
  loading: { KR: "불러오는 중...", JP: "読み込み中..." },
  noPosts: { KR: "게시글이 없습니다.", JP: "投稿がありません。" },
  like: { KR: "좋아요", JP: "いいね" },
  comments: { KR: "댓글", JP: "コメント" },
  views: { KR: "조회", JP: "閲覧" },
  post: { KR: "게시글", JP: "投稿" },
  list: { KR: "목록", JP: "一覧" },
  edit: { KR: "수정", JP: "編集" },
  delete: { KR: "삭제", JP: "削除" },
  commentInput: { KR: "댓글 입력", JP: "コメントを入力" },
  submit: { KR: "작성", JP: "作成" },
  myDiary: { KR: "내 일기", JP: "私の日記" },
  diaryDescription: {
    KR: "로그인한 계정으로 작성한 일기만 표시됩니다.",
    JP: "ログイン中のアカウントで作成した日記のみ表示されます。",
  },
  writeDiary: { KR: "일기 쓰기", JP: "日記を書く" },
  loginRequired: { KR: "로그인이 필요합니다.", JP: "ログインが必要です。" },
  diaryLoginDescription: {
    KR: "일기는 개인 기록이므로 로그인 후 확인할 수 있습니다.",
    JP: "日記は個人記録のため、ログイン後に確認できます。",
  },
  loginAction: { KR: "로그인하기", JP: "ログインする" },
  diaryLoadError: {
    KR: "일기 목록을 불러오지 못했습니다.",
    JP: "日記一覧を読み込めませんでした。",
  },
  noDiaries: {
    KR: "아직 작성한 일기가 없습니다.",
    JP: "まだ作成した日記がありません。",
  },
  firstDiaryHint: { KR: "첫 기록을 남겨보세요.", JP: "最初の記録を残してみましょう。" },
  firstDiary: { KR: "첫 일기 쓰기", JP: "最初の日記を書く" },
  viewDetail: { KR: "자세히 보기", JP: "詳しく見る" },
  listBack: { KR: "목록으로", JP: "一覧へ" },
  deleteInProgress: { KR: "삭제 중", JP: "削除中" },
  updatedAt: { KR: "마지막 수정:", JP: "最終更新:" },
  mainServices: { KR: "FlowerBark 주요 서비스", JP: "FlowerBark 主なサービス" },
  bannerGuideBadge: { KR: "이용안내", JP: "利用案内" },
  bannerGuideTitle: { KR: "따뜻한 기술로", JP: "温かな技術で" },
  bannerGuideHighlight: { KR: "어르신과 함께", JP: "ご高齢の方とともに" },
  bannerGuideDesc: { KR: "합니다", JP: "寄り添います" },
  bannerGuideButton: { KR: "이용 안내 보러가기 →", JP: "利用案内を見る →" },
  bannerDiaryBadge: { KR: "AI 일기 서비스", JP: "AI日記サービス" },
  bannerDiaryTitle: { KR: "오늘 하루를 기록하면", JP: "今日の一日を記録すると" },
  bannerDiaryHighlight: { KR: "AI가 추억으로", JP: "AIが思い出として" },
  bannerDiaryDesc: { KR: "요약해 드려요", JP: "まとめます" },
  bannerDiaryButton: { KR: "일기 쓰러 가기 →", JP: "日記を書きに行く →" },
  bannerGameBadge: { KR: "미니게임 오픈", JP: "ミニゲーム公開" },
  bannerGameTitle: { KR: "두뇌 건강을 위한", JP: "脳の健康のための" },
  bannerGameHighlight: { KR: "미니게임", JP: "ミニゲーム" },
  bannerGameDesc: { KR: "을 즐겨보세요", JP: "をお楽しみください" },
  bannerGameButton: { KR: "게임 입장하기 →", JP: "ゲームに入る →" },
  bannerChatbotBadge: { KR: "AI 챗봇 상담", JP: "AIチャットボット相談" },
  bannerChatbotTitle: { KR: "궁금한 점을 물어보세요", JP: "気になることを聞いてください" },
  bannerChatbotHighlight: { KR: "AI가 실시간으로", JP: "AIがリアルタイムで" },
  bannerChatbotDesc: { KR: "답변해 드립니다", JP: "お答えします" },
  bannerChatbotButton: { KR: "대화 시작하기 →", JP: "会話を始める →" },
  serviceCommunityTitle: { KR: "커뮤니티", JP: "コミュニティ" },
  serviceCommunityDesc: {
    KR: "다양한 정보를 공유하고 소통하는 공간입니다.",
    JP: "さまざまな情報を共有し、交流できる場所です。",
  },
  serviceCommunityButton: { KR: "게시판 이동 →", JP: "掲示板へ移動 →" },
  serviceDiaryTitle: { KR: "AI 일기 작성", JP: "AI日記作成" },
  serviceDiaryDesc: {
    KR: "오늘 하루를 기록하면 AI가 소중한 추억으로 요약해 드려요.",
    JP: "今日の一日を記録すると、AIが大切な思い出としてまとめます。",
  },
  serviceDiaryButton: { KR: "일기 쓰기 →", JP: "日記を書く →" },
  serviceGameTitle: { KR: "미니게임", JP: "ミニゲーム" },
  serviceGameDesc: {
    KR: "Temporalis Online 대기실에서 게임을 즐겨보세요.",
    JP: "Temporalis Onlineの待機室でゲームをお楽しみください。",
  },
  serviceGameButton: { KR: "입장하기 →", JP: "入場する →" },
  serviceChatbotTitle: { KR: "AI 챗봇", JP: "AIチャットボット" },
  serviceChatbotDesc: {
    KR: "궁금한 점을 묻고 AI와 실시간으로 대화를 나눠보세요.",
    JP: "気になることを質問して、AIとリアルタイムで会話してみましょう。",
  },
  serviceChatbotButton: { KR: "대화 시작 →", JP: "会話を始める →" },
  newsAndUpdates: { KR: "뉴스 및 소식", JP: "ニュースとお知らせ" },
  newsDescription: {
    KR: "센터의 새로운 소식과 유용한 정보를 전달해 드립니다.",
    JP: "センターの新しいお知らせと役立つ情報をお届けします。",
  },
  viewAll: { KR: "전체보기 +", JP: "すべて見る +" },
  noNews: { KR: "등록된 뉴스가 없습니다.", JP: "登録されたニュースがありません。" },
  latestNews: { KR: "최신 뉴스를 확인하세요", JP: "最新ニュースをご確認ください" },
  breadcrumbIntro: { KR: "홈 > 센터 소개", JP: "ホーム > センター紹介" },
  introGreetingTitle: { KR: "🌸 인사말", JP: "🌸 ごあいさつ" },
  introGreetingBody: {
    KR: "꽃멍이 센터는 어르신들의 행복하고 건강한 노후를 위해 설립된 기관입니다. 따뜻한 마음으로 어르신 한 분 한 분을 소중히 모시겠습니다.",
    JP: "花モンイセンターは、ご高齢の方々の幸せで健康な老後を支えるために設立された機関です。温かな心でお一人おひとりを大切にお迎えします。",
  },
  introPurposeTitle: { KR: "🎯 설립 목적", JP: "🎯 設立目的" },
  introPurposeLiving: {
    KR: "독거노인 및 취약계층 어르신 생활 지원",
    JP: "一人暮らしの高齢者および支援が必要な方の生活支援",
  },
  introPurposeSocial: {
    KR: "어르신 사회 참여 및 여가 활동 지원",
    JP: "ご高齢の方の社会参加と余暇活動の支援",
  },
  introPurposeAi: {
    KR: "AI 기술을 활용한 스마트 복지 서비스 제공",
    JP: "AI技術を活用したスマート福祉サービスの提供",
  },
  introPurposeNetwork: {
    KR: "지역사회 네트워크 구축 및 협력",
    JP: "地域社会ネットワークの構築と連携",
  },
  introOrgTitle: { KR: "🏢 조직 안내", JP: "🏢 組織案内" },
  introOrgDirector: { KR: "센터장", JP: "センター長" },
  introOrgDeputy: { KR: "부센터장", JP: "副センター長" },
  introOrgWelfare: { KR: "복지팀장", JP: "福祉チーム長" },
  introOrgIt: { KR: "IT팀장", JP: "ITチーム長" },
  introLocationTitle: { KR: "📍 오시는 길", JP: "📍 アクセス" },
  addressLabel: { KR: "주소:", JP: "住所:" },
  phoneLabel: { KR: "전화:", JP: "電話:" },
  faxLabel: { KR: "팩스:", JP: "FAX:" },
  hoursLabel: { KR: "운영시간:", JP: "運営時間:" },
  weekdayHours: { KR: "평일 09:00 ~ 18:00", JP: "平日 09:00 ~ 18:00" },
  breadcrumbBusiness: { KR: "홈 > 사업 소개", JP: "ホーム > 事業紹介" },
  businessIntro: {
    KR: "꽃멍이 센터가 제공하는 다양한 서비스를 소개합니다.",
    JP: "花モンイセンターが提供するさまざまなサービスをご紹介します。",
  },
  businessDiaryDesc: {
    KR: "어르신의 하루를 기록하면 AI가 소중한 추억으로 요약해 드립니다.",
    JP: "ご高齢の方の一日を記録すると、AIが大切な思い出としてまとめます。",
  },
  businessGameDesc: {
    KR: "두뇌 건강을 위한 다양한 미니게임을 즐겨보세요.",
    JP: "脳の健康のためのさまざまなミニゲームをお楽しみください。",
  },
  businessChatbotDesc: {
    KR: "24시간 AI 챗봇이 궁금한 점을 답변해 드립니다.",
    JP: "24時間、AIチャットボットが気になることにお答えします。",
  },
  businessCommunityDesc: {
    KR: "어르신들이 서로 소통하고 정보를 공유하는 공간입니다.",
    JP: "ご高齢の方同士が交流し、情報を共有できる場所です。",
  },
  businessTranslationTitle: { KR: "다국어 번역", JP: "多言語翻訳" },
  businessTranslationDesc: {
    KR: "한국어, 일본어 등 다양한 언어로 번역 서비스를 제공합니다.",
    JP: "韓国語、日本語など、さまざまな言語への翻訳サービスを提供します。",
  },
  businessNewsTitle: { KR: "뉴스 & 소식", JP: "ニュース & お知らせ" },
  breadcrumbGuide: { KR: "홈 > 이용 안내", JP: "ホーム > 利用案内" },
  guideHowToTitle: { KR: "📋 이용 방법", JP: "📋 利用方法" },
  guideStepSignupTitle: { KR: "회원가입", JP: "会員登録" },
  guideStepSignupDesc: { KR: "이메일로 간편하게 가입하세요.", JP: "メールアドレスで簡単に登録できます。" },
  guideStepLoginTitle: { KR: "로그인", JP: "ログイン" },
  guideStepLoginDesc: {
    KR: "가입한 이메일과 비밀번호로 로그인하세요.",
    JP: "登録したメールアドレスとパスワードでログインしてください。",
  },
  guideStepServiceTitle: { KR: "서비스 이용", JP: "サービス利用" },
  guideStepServiceDesc: {
    KR: "일기, 게임, 챗봇 등 다양한 서비스를 이용하세요.",
    JP: "日記、ゲーム、チャットボットなど、さまざまなサービスをご利用ください。",
  },
  guideStepCommunityTitle: { KR: "커뮤니티 참여", JP: "コミュニティ参加" },
  guideStepCommunityDesc: {
    KR: "게시판에서 다른 어르신들과 소통하세요.",
    JP: "掲示板で他のご高齢の方々と交流してください。",
  },
  guideFaqTitle: { KR: "❓ 자주 묻는 질문", JP: "❓ よくある質問" },
  guideFaqSignupQ: { KR: "회원가입은 어떻게 하나요?", JP: "会員登録はどのようにしますか？" },
  guideFaqSignupA: {
    KR: "우측 상단 로그인 버튼을 클릭 후 회원가입을 진행해 주세요.",
    JP: "右上のログインボタンをクリックして、会員登録を進めてください。",
  },
  guideFaqDiaryQ: { KR: "AI 일기는 어떻게 사용하나요?", JP: "AI日記はどのように使いますか？" },
  guideFaqDiaryA: {
    KR: "로그인 후 일기 메뉴에서 오늘의 일기를 작성하면 AI가 자동으로 요약해 드립니다.",
    JP: "ログイン後、日記メニューで今日の日記を書くとAIが自動で要約します。",
  },
  guideFaqPostQ: { KR: "게시글은 누구나 작성할 수 있나요?", JP: "投稿は誰でも作成できますか？" },
  guideFaqPostA: { KR: "커뮤니티 게시판은 누구나 작성 가능합니다.", JP: "コミュニティ掲示板は誰でも作成できます。" },
  guideFaqTranslationQ: { KR: "번역 기능은 어떻게 사용하나요?", JP: "翻訳機能はどのように使いますか？" },
  guideFaqTranslationA: {
    KR: "상단 헤더의 한국어/日本語 버튼을 클릭하면 페이지 전체가 번역됩니다.",
    JP: "上部ヘッダーの韓国語/日本語ボタンをクリックするとページが翻訳されます。",
  },
  guideFaqChatbotQ: {
    KR: "AI 챗봇은 어떤 질문이든 답변해 주나요?",
    JP: "AIチャットボットはどんな質問にも答えてくれますか？",
  },
  guideFaqChatbotA: {
    KR: "일반적인 복지 관련 질문에 답변 드립니다. 전문 의료 상담은 별도 문의 바랍니다.",
    JP: "一般的な福祉関連の質問にお答えします。専門的な医療相談は別途お問い合わせください。",
  },
  emailLabel: { KR: "이메일:", JP: "メール:" },
  myPageTitle: { KR: "마이페이지", JP: "マイページ" },
  breadcrumbMyPage: { KR: "홈 > 마이페이지", JP: "ホーム > マイページ" },
  nicknameLabel: { KR: "닉네임", JP: "ニックネーム" },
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
  saveProfile: { KR: "프로필 저장", JP: "プロフィールを保存" },
  saving: { KR: "저장 중...", JP: "保存中..." },
  changePassword: { KR: "비밀번호 변경", JP: "パスワード変更" },
  deleteAccount: { KR: "회원 탈퇴", JP: "退会" },
  deleteAccountConfirm: {
    KR: "정말 탈퇴하시겠습니까?",
    JP: "本当に退会しますか？",
  },
  breadcrumbPassword: {
    KR: "마이페이지 > 비밀번호 변경",
    JP: "マイページ > パスワード変更",
  },
  currentPassword: { KR: "현재 비밀번호", JP: "現在のパスワード" },
  newPassword: { KR: "새 비밀번호", JP: "新しいパスワード" },
  newPasswordCheck: { KR: "새 비밀번호 확인", JP: "新しいパスワード確認" },
  passwordAllRequired: {
    KR: "모든 항목을 입력해 주세요.",
    JP: "すべての項目を入力してください。",
  },
  passwordMismatch: {
    KR: "새 비밀번호가 일치하지 않습니다.",
    JP: "新しいパスワードが一致しません。",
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
  changing: { KR: "변경 중...", JP: "変更中..." },
  back: { KR: "돌아가기", JP: "戻る" },
} as const;

type TranslationKey = keyof typeof UI_TRANSLATIONS;

export const getSavedLanguage = (): Language => {
  if (typeof window === "undefined") return "KR";

  const saved = localStorage.getItem(LANG_KEY);
  return saved === "JP" ? "JP" : "KR";
};

export const setSavedLanguage = (lang: Language) => {
  localStorage.setItem(LANG_KEY, lang);
};

export const t = (key: TranslationKey, lang: Language) =>
  UI_TRANSLATIONS[key][lang];

export const applyFixedTranslations = (
  lang: Language,
  root: ParentNode = document
) => {
  root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n as TranslationKey | undefined;
    if (!key || !UI_TRANSLATIONS[key]) return;

    const translated = UI_TRANSLATIONS[key][lang];
    if (element.textContent !== translated) {
      element.textContent = translated;
    }
  });

  root.querySelectorAll<HTMLElement>("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder as TranslationKey | undefined;
    if (!key || !UI_TRANSLATIONS[key]) return;

    const translated = UI_TRANSLATIONS[key][lang];
    if (element.getAttribute("placeholder") !== translated) {
      element.setAttribute("placeholder", translated);
    }
  });
};
