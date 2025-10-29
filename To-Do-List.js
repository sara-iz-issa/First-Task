//لإختبار صندوق الإدخال في حال كان فارغ يعطي تنبيه والا يضيف القيمة مع زر حذف
function funclick () {
  let rel = document.querySelector(".input-write-js").value;
  if(rel === ''){
    alert ('its Empty');
  } else {
    const newiteminput = document.querySelector('.input-write-js');
    const newitem = newiteminput.value ;
    const html = `
    <p class="para-css">${newitem}</p>
    <button class="button-delete-css button-delete-js"
    onclick="deletefun()"
    >Delete</buttom>
    `;
    document.querySelector('.new-item-js').innerHTML = html;
    newiteminput.value = '';
  }

}

//لحذف القيمة و الزر
function deletefun () {
  document.querySelector('.new-item-js').textContent = '';
}
