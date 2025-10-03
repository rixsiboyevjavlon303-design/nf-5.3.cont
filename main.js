alert("Sizda hozir random sonlar chiqishni boshlaydi !")

const random = Math.floor( Math.random() *100)

alert("Random orqali chiqqan son: " + random)

const cn = confirm("Biz random sonni 2 ga kopaytirmoqchi va bolmoqchimiz !")

alert("Random orqali chiqqan son " + random + " edi\n" + 
    "biz buni 2ga kopaytirib " + random * 2 + " sonini chiqardik\n" + 
    "va shuni 2ga bolib: " + random * 2 / 2 + " sonini chiqardik\n" + 
    "va shu sonni 3 ga bolgandagi qoldiq: " + random % 3 + " sonini chiqardik"
)