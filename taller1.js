//TALLER 1 - JAVASCRIPT
//__________________________________________________________________________

/*
EJERCICIO 1
Realiza el cálculo del salario que debe recibir un trabajador 
que gana x salario con un descuento del 4% por salud y 7% por pensión.
*/

//Datos de entrada
let sueldo = Number(prompt("Ingrese el sueldo del empleado"));
let salud;
let pension;

//Cálculos
salud = sueldo * 0.04;
pension = sueldo * 0.07;
let salarioNeto = sueldo - salud - pension;

//Datos de salida
alert(
    "El sueldo del empleado es: " + sueldo + "\n" +
    "El descuento por salud es: " + salud + "\n" +
    "El descuento por pension es: " + pension + "\n" +
    "El salario final del empleado es: " + salarioNeto
);
//____________________________________________________________________________

/*
EJERCICIO 2
Aplica la fórmula a = (b*h)/2 para calcular el área de un triángulo donde sus dimensiones
base y altura se deben pedir al usuario que las digite.
*/

//Datos de entrada
let base = Number(prompt("Ingrese la base del triángulo"));
let altura = Number(prompt("Ingrese la altura del triángulo"));

//Cálculo del área
let areaTriangulo = (base * altura) / 2;

//Datos de salida
alert(
    "La base del triángulo es: " + base + "\n" +
    "La altura del triángulo es: " + altura + "\n" +
    "El área del triángulo es: " + areaTriangulo
);
//___________________________________________________________________________

/*
EJERCICIO 3
Realiza las operaciones de suma, resta, multiplicación, división, y módulo pidiéndole solo
2 números al usuario.
*/

//Datos de entrada
let numero1 = Number(prompt("Ingrese el primer número"));
let numero2 = Number(prompt("Ingrese el segundo número"));

//Cálculos
let suma = numero1 + numero2; 
let resta = numero1 - numero2;
let multiplicacion = numero1 * numero2;
let division = numero1 / numero2;
let modulo = numero1 % numero2;

//Datos de salida
alert(
    "La suma es: " + suma + "\n" +
    "La resta es: " + resta + "\n" +
    "La multiplicación es: " + multiplicacion + "\n" +
    "La división es: " + division + "\n" +
    "El módulo es: " + modulo
);
//__________________________________________________________________________

/*
EJERCICIO 4
Calcule el sueldo mensual de un trabajador ingresando el número de horas trabajadas en
el mes y el valor tanto como delas horas normales de trabajo y las horas extras.
*/

//Datos de entrada
let horasNormales = Number(prompt("Ingrese el número de horas normales trabajadas en el mes"));
let valorHoraNormal = Number(prompt("Ingrese el valor de la hora normal"));
let horasExtras = Number(prompt("Ingrese el número de horas extras trabajadas en el mes"));
let valorHoraExtra = Number(prompt("Ingrese el valor de la hora extra"));

//Cálculos
let sueldoMensual = (horasNormales * valorHoraNormal) + (horasExtras * valorHoraExtra);

//Datos de salida
alert(
    "El número de horas normales trabajadas en el mes es: " + horasNormales + "\n" +
    "El valor de la hora normal es: " + valorHoraNormal + "\n" +
    "El número de horas extras trabajadas en el mes es: " + horasExtras + "\n" +
    "El valor de la hora extra es: " + valorHoraExtra + "\n" +
    "El sueldo mensual del empleado es: " + sueldoMensual
);
//__________________________________________________________________________

/*
EJERCICIO 5
Digita el ingreso del precio de un producto y se debe calcular el IVA, mostrar cuanto es el
IVA que seagrega, mostrar el precio del producto sin IVA y el total a pagar.
*/

//Datos de entrada
let precioProducto = Number(prompt("Ingrese el precio del producto"));
let iva = Number(prompt("Ingrese el porcentaje de IVA"));

//Cálculos
let valorIva = (precioProducto * iva) / 100;
let precioSinIva = precioProducto - valorIva;
let totalPagar = precioProducto + valorIva;

//Datos de salida
alert(
    "El precio del producto es: " + precioProducto + "\n" +
    "El porcentaje de IVA es: " + iva + "\n" +
    "El valor del IVA es: " + valorIva + "\n" +
    "El precio del producto sin IVA es: " + precioSinIva + "\n" +
    "El total a pagar es: " + totalPagar
);
//__________________________________________________________________________

/*
EJERCICIO 6
Calcule el porcentaje de alumnos y alumnas de un salón de clase, digitando el total de
alumnos hombres y mujeres.
*/

//Datos de entrada
let totalHombres = Number(prompt("Ingrese el total de alumnos hombres"));
let totalMujeres = Number(prompt("Ingrese el total de alumnas mujeres"));

//Cálculos
let totalAlumnos = totalHombres + totalMujeres;
let porcentajeHombres = (totalHombres / totalAlumnos) * 100;
let porcentajeMujeres = (totalMujeres / totalAlumnos) * 100;

//Datos de salida
alert(
    "El total de alumnos hombres es: " + totalHombres + "\n" +
    "El total de alumnas mujeres es: " + totalMujeres + "\n" +
    "El total de alumnos es: " + totalAlumnos + "\n" +
    "El porcentaje de alumnos hombres es: " + porcentajeHombres.toFixed(2) + "%\n" +
    "El porcentaje de alumnas mujeres es: " + porcentajeMujeres.toFixed(2) + "%"
);

//__________________________________________________________________________

/*
EJERCICIO 7
Calcule el promedio de 3 notas deun alumno, el rango de cada nota es del 1 al 5.
*/

//Datos de entrada
let nota1 = Number(prompt("Ingrese la primera nota del alumno (rango 1-5)"));
let nota2 = Number(prompt("Ingrese la segunda nota del alumno (rango 1-5)"));
let nota3 = Number(prompt("Ingrese la tercera nota del alumno (rango 1-5)"));

//Cálculos
let promedio = (nota1 + nota2 + nota3) / 3;

//Datos de salida
alert(
    "La primera nota es: " + nota1 + "\n" +
    "La segunda nota es: " + nota2 + "\n" +
    "La tercera nota es: " + nota3 + "\n" +
    "El promedio del alumno es: " + promedio.toFixed(2)
);