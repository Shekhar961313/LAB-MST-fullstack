let expenses = []
let editIndex = -1

function addExpense(){

    let name = document.getElementById("name").value
    let amount = Number(document.getElementById("amount").value)
    let category = document.getElementById("category").value

    let obj = {
        name: name,
        amount: amount,
        category: category
    }

    expenses.push(obj)

    showExpenses()

    document.getElementById("name").value = ""
    document.getElementById("amount").value = ""
}

function showExpenses(){

    let list = document.getElementById("list")
    list.innerHTML = ""

    let sum = 0

    for(let i=0;i<expenses.length;i++){

        let e = expenses[i]

        sum += e.amount

        list.innerHTML +=
        "<li onclick='selectExpense("+i+")'>" +
        e.name + " - " + e.amount + " - " + e.category +
        "</li>"
    }

    document.getElementById("total").innerHTML = sum
}

function selectExpense(i){

    let e = expenses[i]

    document.getElementById("name").value = e.name
    document.getElementById("amount").value = e.amount
    document.getElementById("category").value = e.category

    editIndex = i
}

function updateExpense(){

    if(editIndex == -1){
        alert("Select an expense first")
        return
    }

    let name = document.getElementById("name").value
    let amount = Number(document.getElementById("amount").value)
    let category = document.getElementById("category").value

    expenses[editIndex] = {
        name: name,
        amount: amount,
        category: category
    }

    editIndex = -1

    showExpenses()
}