// WebGL available AND hardware-accelerated. Software rasterisers (SwiftShader, llvmpipe,
// Microsoft Basic Render) would drop the whole page to a few fps, so they get CSS fallbacks.
// Append ?gl=force to the URL to bypass the check when testing.
export function supportsWebGL() {
  try {
    if (new URLSearchParams(window.location.search).get('gl') === 'force') return true;
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}
