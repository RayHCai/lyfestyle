import { describe, expect, it } from 'vitest';
import { linkTarget } from '../src/lib/links';

describe('linkTarget', () => {
    it('opens another document for a page: link', () => {
        expect(linkTarget('page:0F8FAD5B-D9CB-469F-A165-70867728950E')).toEqual({
            page: '0f8fad5b-d9cb-469f-a165-70867728950e',
        });
    });

    it('opens web and mail addresses outside the app', () => {
        expect(linkTarget('https://example.com/a?b=1')).toEqual({
            url: 'https://example.com/a?b=1',
        });
        expect(linkTarget('http://localhost:3000')).toEqual({ url: 'http://localhost:3000/' });
        expect(linkTarget('mailto:someone@example.com')).toEqual({
            url: 'mailto:someone@example.com',
        });
    });

    it('goes nowhere for anything else', () => {
        for (const href of [
            '',
            'javascript:alert(1)',
            'file:///C:/Windows/System32/calc.exe',
            '/relative/path',
            'example.com',
            'page:not-a-uuid',
        ])
            expect(linkTarget(href)).toBeNull();
    });
});
