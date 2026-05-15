import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 1. 반드시 'export' 키워드가 있어야 하며, 함수 이름은 'middleware'여야 합니다.
<<<<<<< HEAD
export function proxy(request: NextRequest) {
=======
export function proxy(_request: NextRequest) {
>>>>>>> origin/hmh
  return NextResponse.next()
}

// 2. 설정 객체
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/hmh
