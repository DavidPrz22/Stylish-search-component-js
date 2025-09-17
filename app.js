document.addEventListener('DOMContentLoaded',()=>{
    const selector = document.querySelector('.selector');

    let search_container = document.querySelector(('.search-results'));
    const search_container_archive = document.querySelector(('.search-results')).cloneNode(true);

    let search_container_rect;

    const options = search_container.querySelectorAll('.option');
    let Experiments_options;

    let option_width = document.querySelector('.option').getBoundingClientRect().width;
    let option_height = document.querySelector('.option').getBoundingClientRect().height;
    selector.style.width = `${option_width}px`;
    selector.style.height =` ${option_height}px`;

    options.forEach((el)=> {
        el.addEventListener('mouseenter', translateSelector);
    });

    search_container_rect = search_container.getBoundingClientRect();
    function translateSelector(e) {
        let el_dimentions = e.target.getBoundingClientRect();

        selector.style.top = `${(el_dimentions.top - search_container_rect.top + search_container.scrollTop)}px`;
       
        document.querySelector('.selected').classList.remove('selected');
        e.target.classList.add('selected');
    }

    const input = document.querySelector('#inputText');
    let searchResults = [];

    input.addEventListener('input', ()=> {
        
        if (input.matches('.experimentsExp')) {
            
            let arr = [];
            
            Experiments_options.querySelectorAll('.option').forEach((e)=>{
                if (e.innerText.toLowerCase().includes(input.value.toLowerCase())) {
                    arr.push(e.cloneNode(true));
                }
            });

            let ul_experiment = search_container.querySelector('ul.experiments').cloneNode(true);

            while (ul_experiment.lastElementChild.matches('.option')) ul_experiment.lastElementChild.remove();
            arr.forEach(e => ul_experiment.appendChild(e));

            search_container.replaceChildren();
            search_container.appendChild(ul_experiment);

            if (search_container.querySelector('.menu')) {
                search_container.querySelector('.menu').addEventListener('click', resetSearchContainer);
            }

            if (search_container.querySelector('.title').innerText == 'Not Found!') search_container.querySelector('.title').innerText = 'Experiments';

            updateSearchcontainertwo();

        } else {

            searchResults = [];

            options.forEach((element)=> {
                let textInOption = element.innerText.toLowerCase();
                let inputValue = input.value.toLowerCase();

                if (textInOption.includes(inputValue)) {
                    
                    searchResults.push(element);
                }
            });

            let elements_found = {};
            let elements_render = [];

            searchResults.forEach((e)=> {
                if (!elements_found[e.id]) {

                    elements_found[e.id] = [e];
                } else {
                    elements_found[e.id].push(e);
                }
            });

            Object.values(elements_found).forEach((e)=>{

                let parent = e[0].parentElement.cloneNode(true);

                while (parent.lastElementChild.matches('.option'))
                    parent.lastElementChild.remove();

                e.forEach((op)=> {
                    op.addEventListener('mouseenter', translateSelector);
                    parent.appendChild(op.cloneNode(true));
                })

                elements_render.push(parent);
            })

            search_container.replaceChildren();
            elements_render.forEach(e => search_container.appendChild(e));
            
            updateSearchcontainer();
        }

    }); 

    search_container.querySelector('.option.experiments').addEventListener('click', displayExperiments);

    function updateSearchcontainer() {
        if (search_container.firstElementChild) {

            if (search_container.querySelector('.option.experiments')) search_container.querySelector('.option.experiments').addEventListener('click', displayExperiments);

            search_container.querySelectorAll('.option').forEach((el)=> {
                el.addEventListener('mouseenter', translateSelector);
            });
            search_container_rect = search_container.getBoundingClientRect();
            search_container.appendChild(selector);
            search_container.firstElementChild.querySelector('.option').classList.add('selected');

        } else {
            search_container.innerText = 'No Found!';
        }
    }

    function updateSearchcontainertwo() {
        if (search_container.firstElementChild.querySelector('.option')) {

            search_container.querySelectorAll('.option').forEach((el)=> {
                el.addEventListener('mouseenter', translateSelector);
            });
            search_container_rect = search_container.getBoundingClientRect();
            search_container.appendChild(selector);
            search_container.firstElementChild.querySelector('.option').classList.add('selected');

        } else {
            search_container.querySelector('.title').innerText = 'Not Found!';
        }
    }

    function resetSearchContainer(){
        search_container.replaceChildren();
        search_container.innerHTML = search_container_archive.innerHTML;
        updateSearchcontainer();
        input.classList.remove('experimentsExp');
    }

    function displayExperiments() {
        search_container.innerHTML = `
        <ul class="experiments">
                    <li id="experiements" class="title">Experiements</li>
                    <li id="experiements" class="option menu experiments selected"><i class="fa-solid fa-bars"></i></i><div class="text">Menu</div></li>
                    <li id="experiements" class="option experiments "><i class="fa-solid fa-bolt"></i><div class="text">Inspect Component</div></li>
                    <li id="experiements" class="option experiments "><i class="fa-solid fa-bolt"></i><div class="text">Copy Source</div></li>
                    <li id="experiements" class="option experiments "><i class="fa-solid fa-bolt"></i><div class="text">Link Preview</div></li>
                    <li id="experiements" class="option experiments "><i class="fa-solid fa-bolt"></i><div class="text">Component Menu</div></li>
                    <li id="experiements" class="option experiments "><i class="fa-solid fa-bolt"></i><div class="text">Quick Links</div></li>
                    <li id="experiements" class="option experiments "><i class="fa-solid fa-bolt"></i><div class="text">Minimap</div></li>
        </ul>`;
        

        search_container.querySelector('ul').classList.add('animation')

        Experiments_options = search_container.cloneNode(true);
        search_container.querySelectorAll('.option').forEach((el) => el.addEventListener('mouseenter', translateSelector));
        search_container_rect = search_container.getBoundingClientRect();

        search_container.appendChild(selector);
        search_container.firstElementChild.querySelector('.option').classList.add('selected');
        input.classList.add('experimentsExp');

        search_container.querySelector('.menu').addEventListener('click', resetSearchContainer);
    }
});
