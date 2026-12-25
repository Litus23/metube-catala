import { describe, it, expect } from 'vitest';
import { localizeCatalog } from './catalog-ca';
import { FormatCatalog } from './interfaces';
describe('catàleg català', () => {
  it('tradueix etiquetes i conserva identificadors i valors per defecte', () => {
    const source = { download_type: { default: 'video', options: [{ id:'video', text:'Video', format:{default:'any',options:[{id:'any',text:'Auto',quality:{default:'best',options:[{id:'best',text:'Best'}]}}]} }] } } as FormatCatalog;
    const result = localizeCatalog(source);
    expect(result.download_type.default).toBe('video');
    expect(result.download_type.options[0].id).toBe('video');
    expect(result.download_type.options[0].text).toBe('Vídeo');
    expect(result.download_type.options[0].format.options[0].id).toBe('any');
    expect(result.download_type.options[0].format.options[0].text).toBe('Automàtic');
    expect(source.download_type.options[0].text).toBe('Video');
  });
});
