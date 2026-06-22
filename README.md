# cursor-demo

사용자 목록에서 이메일을 추출·검증하는 유틸리티 모듈입니다.

## 사용법

```js
import {
  extractEmails,
  isValidEmail,
  getValidEmails,
  getUniqueValidEmails,
} from './src/index.js';

const users = [
  { email: 'good@example.com' },
  { email: 'bad-email' },
  { email: 'good@example.com' },
];

extractEmails(users);           // ['good@example.com', 'bad-email', 'good@example.com']
isValidEmail('user@example.com'); // true
getValidEmails(users);          // ['good@example.com']
getUniqueValidEmails(users);    // ['good@example.com']
```

## 테스트

```bash
npm test
```

## 릴리스 노트

### v1.0.0

사용자 목록에서 이메일을 추출·검증하는 유틸리티 모듈을 추가했습니다.

#### ✨ 기능

- RFC 5321 실용 패턴 기반 이메일 유효성 검사 (`isValidEmail`) — 공백 trim, 최대 254자 제한 포함
- 사용자 배열에서 `email` 필드 추출 (`extractEmails`)
- 유효한 이메일만 필터링 (`getValidEmails`)
- 중복을 제거한 유효 이메일 목록 반환 (`getUniqueValidEmails`)
- `src/index.js`에서 위 API를 공개 export

#### 🧹 기타

- CommonJS → ES Modules(`"type": "module"`) 전환
- Node.js 내장 `node:test` 기반 단위 테스트 7건 추가
- `npm test` 스크립트를 테스트 실행으로 연결
