export default function Footer() {
  return (
    <footer
      data-no-translate
      className="w-full border-t border-gray-200 bg-white mt-auto"
    >

      <div className="w-full px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">

        <p>© 2025 MyApp. All rights reserved.</p>

        <div className="flex gap-6">
          <a href="/terms" className="hover:text-blue-500 transition" data-i18n="terms">
            이용약관
          </a>
          <a href="/privacy" className="hover:text-blue-500 transition" data-i18n="privacy">
            개인정보처리방침
          </a>
          <a href="/contact" className="hover:text-blue-500 transition" data-i18n="contact">
            문의하기
          </a>
        </div>

      </div>

    </footer>
  );
}
