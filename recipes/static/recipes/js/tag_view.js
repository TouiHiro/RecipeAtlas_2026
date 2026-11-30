document.addEventListener('DOMContentLoaded', function(){
    const tagInput = document.getElementById('tag_input');
    const suggestionsBox = document.getElementById('tag_suggestions');

    if(!tagInput || !suggestionsBox) return;

    function getCurrentTokenInfo(value){
        const lastSpaceIndex = value.lastIndexOf(' ');
        if(lastSpaceIndex === -1){
            return {
                prefix: '',
                currentToken: value.replace(/^#+/, '')
            };
        }
        return {
            prefix: value.slice(0, lastSpaceIndex + 1),
            currentToken: value.slice(lastSpaceIndex + 1).replace(/^#+/, '')
        };
    }

    function hideSuggestions(){
        suggestionsBox.innerHTML = '';
        suggestionsBox.style.display = 'none';
    }

    document.addEventListener('input', function(e){
        if(e.target.id === 'tag_input'){
            const { prefix, currentToken } = getCurrentTokenInfo(tagInput.value);
            const query = currentToken.trim();

            if(query === ''){
                hideSuggestions();
                return;
            }

            fetch(`/recipes/search_tags/?q=${encodeURIComponent(query)}`)
                .then(response => {
                    if(!response.ok){
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    suggestionsBox.innerHTML = '';
                    if(data.results && data.results.length > 0){
                        suggestionsBox.style.display = 'block';
                        data.results.forEach(item => {
                            const div = document.createElement('div');
                            div.className = 'suggestion_item';
                            div.textContent = item.name;
                            div.style.cssText = 'padding:8px; cursor:pointer; background:#fff; border-bottom:1px solid #eee;';

                            div.addEventListener('mouseenter', () => div.style.backgroundColor = '#f0f0f0');
                            div.addEventListener('mouseleave', () => div.style.backgroundColor = '#fff');

                            div.addEventListener('mousedown', function(ev){
                                ev.preventDefault();
                                tagInput.value = `${prefix}${item.name} `;
                                hideSuggestions();
                                tagInput.focus();
                            });

                            suggestionsBox.appendChild(div);
                        });
                    }else{
                        hideSuggestions();
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    hideSuggestions();
                });
        }
    });

    document.addEventListener('click', function(e){
        if(!e.target.closest('.tag_search_wrapper')){
            hideSuggestions();
        }
    });
});