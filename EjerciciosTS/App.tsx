import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

function calcularAreaCuadrado(lado: number): number {
  const area = lado * lado;
  return area;
}

function sumarArreglo(arreglo: number[]): number {
  let suma = 0;
  for (let i = 0; i < arreglo.length; i++) {
    suma = suma + arreglo[i];
  }
  return suma;
}

function dividirEntre5(arreglo: number[]): number[] {
  const resultado = arreglo.map(function (numero: number): number {
    return numero / 5;
  });
  return resultado;
}

interface Alumno {
  name: string;
  edad: number;
  calificacion: number;
}

const alumnos: Alumno[] = [
  {
    name: 'Viviana',
    edad: 19,
    calificacion: 10,
  },
  {
    name: 'Wendy',
    edad: 20,
    calificacion: 8,
  },
  {
    name: 'Gerson',
    edad: 18,
    calificacion: 9,
  },
];

function calcularPromedio(listaAlumnos: Alumno[]): number {
  let sumaCalificaciones = 0;
  for (let i = 0; i < listaAlumnos.length; i++) {
    sumaCalificaciones = sumaCalificaciones + listaAlumnos[i].calificacion;
  }
  const promedio = sumaCalificaciones / listaAlumnos.length;
  return promedio;
}

export default function App() {
  const [acumulador, setAcumulador] = useState(5);

  function incrementar(): void {
    setAcumulador(acumulador + 5);
  }

  function disminuir(): void {
    setAcumulador(acumulador - 5);
  }

  const ladoCuadrado = 6;
  const areaResultado = calcularAreaCuadrado(ladoCuadrado);

  const arregloNumeros = [1, 2, 3, 4, 5];
  const sumaResultado = sumarArreglo(arregloNumeros);

  const arreglo = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  const arregloDividido = dividirEntre5(arreglo);

  const promedioResultado = calcularPromedio(alumnos);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Ejercicios TypeScript - React</Text>

      {/* EJERCICIO 1 */}
      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>1. Área de un cuadrado</Text>
        <Text style={styles.texto}>Lado: {ladoCuadrado}</Text>
        <Text style={styles.resultado}>Área: {areaResultado}</Text>
      </View>

      {/* EJERCICIO 2 */}
      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>2. Suma de un arreglo</Text>
        <Text style={styles.texto}>Arreglo: [{arregloNumeros.join(', ')}]</Text>
        <Text style={styles.resultado}>Suma: {sumaResultado}</Text>
      </View>

      {/* EJERCICIO 3 */}
      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>3. Dividir arreglo entre 5</Text>
        <Text style={styles.texto}>Original: [{arreglo.join(', ')}]</Text>
        <Text style={styles.resultado}>
          Resultado: [{arregloDividido.join(', ')}]
        </Text>
      </View>

      {/* EJERCICIO 4 */}
      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>4. Promedio de calificaciones</Text>
        {alumnos.map(function (alumno: Alumno, indice: number) {
          return (
            <Text style={styles.texto} key={indice}>
              {alumno.name} - Edad: {alumno.edad} - Calificación:{' '}
              {alumno.calificacion}
            </Text>
          );
        })}
        <Text style={styles.resultado}>Promedio: {promedioResultado.toFixed(2)}</Text>
      </View>

      {/* EJERCICIO 5 */}
      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>5. Acumulador con useState</Text>
        <View style={styles.cajaAcumulador}>
          <Text style={styles.valorAcumulador}>{acumulador}</Text>
        </View>
        <View style={styles.filaBotones}>
          <TouchableOpacity style={styles.botonMas} onPress={incrementar}>
            <Text style={styles.textoBoton}>+5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botonMenos} onPress={disminuir}>
            <Text style={styles.textoBoton}>-5</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}


// ESTILOS
const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f2f2f2',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#dddddd',
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  texto: {
    fontSize: 14,
    marginBottom: 4,
  },
  resultado: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginTop: 6,
  },
  cajaAcumulador: {
    borderWidth: 2,
    borderColor: '#4caf50',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 30,
    alignSelf: 'center',
    marginVertical: 10,
  },
  valorAcumulador: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  filaBotones: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  botonMas: {
    backgroundColor: '#3f51b5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  botonMenos: {
    backgroundColor: '#3f51b5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});