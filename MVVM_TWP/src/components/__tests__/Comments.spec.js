import { describe, it, expect, beforeAll} from 'vitest'

import { mount } from '@vue/test-utils'
import CommentCard from '@/components/CommentCard.vue'
import { createPinia, setActivePinia } from 'pinia'
import { useCommentStore } from '@/stores/comments.js'
import { vi } from 'vitest';

beforeAll(() => {
  const pinia = createPinia()
  setActivePinia(pinia)
})

describe('Test about comments components and stores', () => {
  it('renders CommentCard properly', () => {
    const testComment =  {
      "id": 84,
      "post": 1,
      "parent": 0,
      "author": 1,
      "author_name": "admin",
      "author_url": "http://localhost:10003",
      "date": "2025-09-26T18:07:35",
      "date_gmt": "2025-09-26T18:07:35",
      "content": {
        "rendered": "<p>This is a comment!</p>\n"
      },
    }
    const wrapper = mount(CommentCard, { props: { comment: testComment } })

    // expected to show "author_name . formatted date and comment content"
    expect(wrapper.text()).toContain('admin')
  })

  it('should update comments list when if the API return datas', async () => {
    const store = useCommentStore();
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve([{ id: 1, content: 'Test comment' }]),
    });

    await store.getComments();

    expect(store.comments).toEqual([{ id: 1, content: 'Test comment' }]);
  });

  // eslint-disable-next-line vitest/no-commented-out-tests
  // it('should simulate error if API fetch fails', async () => {
  //   const store = useCommentStore();
  //   vi.spyOn(global, 'fetch').mockResolvedValueOnce({
  //     ok: false,
  //     json: () => Promise.resolve({}),
  //   });
  //   await store.getComments();
  //   expect(store.comments).toEqual([]);
  // });

  it('should successfully add a comment', async () => {
    const store = useCommentStore();
    const newComment = { content: 'New Comment', postId: 1 };

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ id: 2, content: 'New Comment' }),
    });

    await store.addComment(newComment);

    expect(store.comments[0].content).toBe('New Comment');
  });

  it('must successfully update a comment', async () => {
    const store = useCommentStore();
    const updatedComment = { id: 1, content: 'Updated comment' };

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(updatedComment),
    });

    await store.updateComment(updatedComment);

    expect(store.comments[1].content).toBe('Updated comment');
  });

  it('should successfully delete a comment', async () => {
    const store = useCommentStore();
    store.comments = [{ id: 1, content: 'Test comment' }];

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({}),
    });

    await store.deleteComment(1);

    expect(store.comments).toHaveLength(0);
  });
})
