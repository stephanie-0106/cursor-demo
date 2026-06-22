// RFC 5321 practical pattern (recommended over full RFC 5322 for production use)
const RFC5321_PRACTICAL_EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/i;
const RFC5321_MAX_EMAIL_LENGTH = 254;

/**
 * 사용자 목록에서 email 필드만 추출한다.
 * @param {unknown} users - 사용자 객체 배열
 * @returns {unknown[]} 추출된 email 값 배열
 */
export function extractEmails(users) {
    if (!Array.isArray(users)) {
        return [];
    }
    return users.map(user => user.email);
}

/**
 * 이메일 문자열이 RFC 5321 실용 패턴에 맞는지 검사한다.
 * @param {unknown} email - 검사할 이메일
 * @returns {boolean} 유효하면 true
 */
export function isValidEmail(email) {
    if (typeof email !== 'string') return false;

    const normalized = email.trim();
    if (normalized.length === 0 || normalized.length > RFC5321_MAX_EMAIL_LENGTH) {
        return false;
    }

    return RFC5321_PRACTICAL_EMAIL_REGEX.test(normalized);
}

/**
 * 사용자 목록에서 유효한 이메일만 추출한다.
 * @param {unknown} users - 사용자 객체 배열
 * @returns {string[]} 유효한 이메일 배열
 */
export function getValidEmails(users) {
    return extractEmails(users).filter(isValidEmail);
}

/**
 * 사용자 목록에서 유효한 이메일만 추출하고 중복을 제거한다.
 * @param {unknown} users - 사용자 객체 배열
 * @returns {string[]} 중복 없는 유효 이메일 배열
 */
export function getUniqueValidEmails(users) {
    return [...new Set(getValidEmails(users))];
}
