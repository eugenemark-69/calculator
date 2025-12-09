const display = document.getElementById("display");//kuhaon ang element nga naay id nga display gikan sa html
//ang display variable kay nag represent sa input box sa calculator

function appendToDislay(input){
  display.value += input; //ang display.value kay ang value sa input box, ang += kay nagpasabot nga i append nato ang input sa existing value

}
function clearDisplay(){
  display.value = ""; // e clear ang screen empty nala ang e print
}

function calculate(){
  try{
  display.value = eval(display.value); //eval function built in na ni, mura nag calculator na daan
  }
  catch(error){
    display.value = "Error"; //try block ni siya kung nay mga error nga mahitabo sa tryblock dali ra makitan og ma show
  }
}