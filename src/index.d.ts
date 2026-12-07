export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface LookupCorpFinanceInput {
	/** 법인등록번호 13자리입니다. 하이픈(`110111-1234567`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 조회 전에 실패합니다. 예: `1100000000001` */
	crno?: string;
	/** 사업연도 4자리(`YYYY`)입니다. 1900년부터 내년까지 받습니다. 생략하면 가장 최근 연도를 자동으로 고릅니다. 예: `2024` */
	bizYear?: string;
	/** 받을 재무제표입니다. 기본 `all`입니다. 아래 type 허용값 표의 값을 씁니다. */
	type?: string;
	/** 연결·별도 구분입니다. 기본 `all`입니다. 아래 scope 허용값 표의 값을 씁니다. */
	scope?: string;
}
/** 기업 재무정보 조회 */
export function lookupCorpFinance(input: LookupCorpFinanceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	lookupCorpFinance(input: LookupCorpFinanceInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof lookupCorpFinance;
export default main;
