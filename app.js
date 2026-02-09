let carcontainer = document.getElementById('carcontainer')
let img = ['https://cdn.bmwblog.com/wp-content/uploads/2018/08/BMW-M5-Competition-test-drive99.jpg' , 'https://ddztmb1ahc6o7.cloudfront.net/longuepointechrysler/wp-content/uploads/2023/04/10011414/d2f629085fcf751f15cbae39162d2495x.jpg' ,'https://azertag.az/files/2015/1/1200x630/1428570710832454289_1200x630.jpg' , 'https://sales-audi.ru/upload/resize_cache/iblock/757/430_286_2/o5hx0riz2k7w184vgc3avcz7js44snyp.jpg' ,'https://turlar.az/uploads/news/171181489767490660838f1d843d.jpg' , 'https://i.pinimg.com/736x/aa/a5/89/aaa5898d0c93953078360fae53f2087e.jpg' , 'https://content.homenetiol.com/0bb99988637f490db6f9b4a5d09074a7.jpg', 'https://res.cloudinary.com/unix-center/image/upload/c_limit,dpr_3.0,f_auto,fl_progressive,g_center,h_240,q_auto:good,w_385/svwpfltutb7q4ezph1vb.jpg' ]
let model = ['Bmw' , 'Dodge challenger ' , 'Mercedes' , 'Audi' ,'Range Rover' , 'Hyundai Santafe' ,'Chevrolet' , 'Ferrari']
let year = ['2012', '2013', '2020' , '2015' , '2017' , '2019' , '2021' , '2019']
let about = ['Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' , 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' , 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' , 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' , 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' ,'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' , 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi' , 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat fugiat deserunt assumenda quia maiores sed praesentium sequi']
 for (let i = 0; i < img.length; i++) {
   carcontainer.innerHTML += `
             <div  class="border w-[300px]  pb-5 rounded-2xl overflow-hidden">
               <div class="overflow-hidden"> <img class="w-[350px] overflow-hidden hover:scale-[1.2] duration-300 ease-in-out" src="${img[i]}" alt="bmw"/></div>
               <div class="pl-2 flex flex-col gap-1"  >
                 <p class="mt-2 text-xl font-[550] font-[Montserrat]">Model : ${model[i]} </p>
                <p class="font-[Montserrat]">Il : ${year[i]}</p>
                <p class=" text-[.9em] font-[Montserrat]">${about[i]}</p>
                <button class=" mt-2 bg-[#1542cc] text-color w-[120px] h-[30px] rounded-[25px] text-white font-[Montserrat] duration-300 ease-in-out hover:border hover:border-[#1542cc] hover:bg-transparent hover:text-[#1542cc]">Ətraflı ...</button>
               </div>
            </div>

   `
    
 }

 //search
 const axtar = document.getElementById('axtar')
 const result = document.getElementById('result')

function tap(){
    const query = axtar.value.toLowerCase();
    const index = model.findIndex(model => model.toLocaleLowerCase() .includes(axtar.value))

      if(index !== -1){
                result.innerHTML = `Model mövcuddur : ${model[index]}`
            }
            else{
                result.innerHTML = `Model yoxdur `
            }
            axtar.value = ''
}


//Mode
let mark = document.getElementById('mark')
function change(){
    let b = '<i class="fa-regular fa-moon text-2xl"></i>'
    let a = '<i class="fa-regular fa-sun text-2xl"></i>'
    document.body.classList.toggle('dark-mode')
    if(mark.innerHTML === b){
        mark.innerHTML = a
    }
    else(mark.innerHTML = b)
}

//menubar
let menu = document.getElementById('menu')
function openmenu(){
   menu.style.top = '60px'
}
function closemenu(){
    menu.style.top = '-100%'
}