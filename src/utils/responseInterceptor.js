import { decryptWithAES } from './cryptoUtils';

export async function setupResponseInterceptor(fetchPromise) {
  try {
    const response = await fetchPromise;
    console.log('[Fetch Interceptor] Raw response:', response);
    
    const clonedResponse = response.clone();
    const data = await clonedResponse.json();
    console.log('[Fetch Interceptor] Parsed response data:', data);
    
    if (data.encrypted_content) {
      console.log('[Fetch Interceptor] Found encrypted content, decrypting...');
      try {
        const decrypted = decryptWithAES(data.encrypted_content);
        console.log('[Fetch Interceptor] Decrypted content:', decrypted);
        
        const jsonResponse = JSON.parse(decrypted);
        console.log('[Fetch Interceptor] Decrypted JSON:', jsonResponse);
        
        // Create new response with decrypted data
        return new Response(JSON.stringify(jsonResponse), {
          status: response.status,
          headers: response.headers
        });
      } catch (decryptError) {
        console.error('[Fetch Interceptor] Decryption failed:', decryptError);
        return response;
      }
    }
    
    console.log('[Fetch Interceptor] No encrypted content found');
    return response;
    
  } catch (error) {
    console.error('[Fetch Interceptor] Error processing response:', error);
    return fetchPromise; // Return the original promise if we can't process
  }
}