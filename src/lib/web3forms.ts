/**
 * The site's form endpoint.
 *
 * ContactPage already posts here with this Web3Forms access key, so the estimate
 * request and the listing request use the same real destination instead of
 * collecting details and dropping them.
 */
export const WEB3FORMS_ACCESS_KEY = 'aec30e8e-785e-4520-a2d1-cb6f8638198a';

export interface Web3FormsResult {
  ok: boolean;
  message: string;
}

export async function submitWeb3Form(payload: Record<string, string>): Promise<Web3FormsResult> {
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...payload }),
    });

    const data = await response.json().catch(() => ({} as { success?: boolean; message?: string }));

    if (response.ok && data?.success) {
      return { ok: true, message: 'sent' };
    }

    return {
      ok: false,
      message:
        typeof data?.message === 'string' && data.message
          ? data.message
          : 'Could not send your request. Please try again.',
    };
  } catch {
    return { ok: false, message: 'Network error while sending your request. Please try again.' };
  }
}
