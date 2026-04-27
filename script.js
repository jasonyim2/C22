document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memo-input');
    const addBtn = document.getElementById('add-btn');
    const memosContainer = document.getElementById('memos-container');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('simpleMemos')) || [];

    // Function to render memos
    function renderMemos() {
        memosContainer.innerHTML = '';
        memos.forEach((memo, index) => {
            const memoItem = document.createElement('div');
            memoItem.className = 'memo-item';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'memo-content';
            
            const textDiv = document.createElement('div');
            textDiv.className = 'memo-text';
            textDiv.textContent = memo.text; // secure text insertion
            
            const dateSpan = document.createElement('span');
            dateSpan.className = 'memo-date';
            const date = new Date(memo.date);
            dateSpan.innerText = date.toLocaleString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            contentDiv.appendChild(textDiv);
            contentDiv.appendChild(dateSpan);

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.title = '삭제';
            deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
            deleteBtn.onclick = () => {
                // Add a small fade-out effect before deleting
                memoItem.style.opacity = '0';
                memoItem.style.transform = 'scale(0.95)';
                setTimeout(() => deleteMemo(index), 200);
            };

            memoItem.appendChild(contentDiv);
            memoItem.appendChild(deleteBtn);
            
            memosContainer.appendChild(memoItem);
        });
    }

    // Function to add a new memo
    function addMemo() {
        const text = memoInput.value.trim();
        if (text) {
            const newMemo = {
                text: text,
                date: new Date().toISOString()
            };
            memos.unshift(newMemo); // Add to the beginning
            saveMemos();
            renderMemos();
            memoInput.value = '';
            memoInput.focus();
        }
    }

    // Function to delete a memo
    function deleteMemo(index) {
        memos.splice(index, 1);
        saveMemos();
        renderMemos();
    }

    // Function to save memos to local storage
    function saveMemos() {
        localStorage.setItem('simpleMemos', JSON.stringify(memos));
    }

    // Event listeners
    addBtn.addEventListener('click', addMemo);

    // Allow adding memo with Ctrl+Enter or Cmd+Enter
    memoInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            addMemo();
        }
    });

    // Initial render
    renderMemos();
});
