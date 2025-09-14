import { db, collection, getDocs, query, orderBy } from './firebase.js';
import { supabase } from './supabase.js';

const postsDiv = document.getElementById('posts');

async function loadPosts() {
    postsDiv.innerHTML = '<p>Loading posts...</p>';

    try {
        const q = query(collection(db, "posts"), orderBy("created_at", "desc"));
        const snapshot = await getDocs(q);

        postsDiv.innerHTML = '';

        if (snapshot.empty) {
            postsDiv.innerHTML = '<p>No posts yet.</p>';
            return;
        }

        for (const doc of snapshot.docs) {
            const data = doc.data();
            let imgHtml = '';

            if (data.imagePath) {
                // Get public URL
                const { data: urlData, error } = supabase.storage
                    .from('images')
                    .getPublicUrl(data.imagePath);

                if (!error && urlData?.publicUrl) {
                    imgHtml = `<img src="${urlData.publicUrl}" alt="Post Image">`;
                }
            }

            const createdAt = data.created_at?.toDate ? data.created_at.toDate().toLocaleString() : '';

            postsDiv.innerHTML += `
                <div class="post">
                    <h2>${data.title}</h2>
                    <div class="date">${createdAt}</div>
                    <p>${data.content}</p>
                    ${imgHtml}
                </div>
            `;
        }
    } catch (err) {
        postsDiv.innerHTML = `<p>Error loading posts: ${err.message}</p>`;
        console.error(err);
    }
}

window.addEventListener('DOMContentLoaded', loadPosts);
