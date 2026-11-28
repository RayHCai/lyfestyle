import { beforeEach, describe, expect, it } from 'vitest';
import { useApp } from '../src/store/app';

describe('openDocumentTab', () => {
    beforeEach(() =>
        useApp.setState({ tabs: [{ key: 'home', view: { name: 'home' } }], active: 'home' }),
    );

    it('opens a document in its own tab and remembers picks made inside it', () => {
        const s = useApp.getState();
        s.navigate({ name: 'documents', id: 'a' });
        useApp.getState().openDocumentTab('b');
        let st = useApp.getState();
        expect(st.tabs.map((t) => t.key)).toEqual(['documents', 'documents:b']);
        expect(st.active).toBe('documents:b');
        st.rememberSelection({ name: 'documents', id: 'c' });
        st = useApp.getState();
        expect(st.tabs[1]).toEqual({ key: 'documents:b', view: { name: 'documents', id: 'c' } });
        expect(st.tabs[0]?.view).toEqual({ name: 'documents', id: 'a' });
    });
});
