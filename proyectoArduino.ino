#define TRIG_PIN 9
#define ECHO_PIN 10

void setup() {
  Serial.begin(9600);             // Inicia la comunicación serial
  pinMode(TRIG_PIN, OUTPUT);      // Configura TRIG como salida
  pinMode(ECHO_PIN, INPUT);       // Configura ECHO como entrada
}

void loop() {
  long duration;
  float distanceCm;

  // Limpia el pin TRIG
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);

  // Envia pulso de 10us al pin TRIG
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  // Lee la duración del pulso en ECHO
  duration = pulseIn(ECHO_PIN, HIGH);

  // Calcula la distancia en centímetros
  distanceCm = duration * 0.0343 / 2;

  // Verifica que la lectura sea válida (rango de 2 cm a 400 cm típico del sensor)
  if (distanceCm >= 2 && distanceCm <= 400) {
    // Envía el dato en formato JSON por el puerto serie
    Serial.print("{\"distancia_cm\": ");
    Serial.print(distanceCm, 2);   // 2 decimales
    Serial.println("}");
  } else {
    // Envía un dato inválido si está fuera de rango
    Serial.println("{\"distancia_cm\": null}");
  }

  delay(4000); // Espera 4 segundos antes de la siguiente medición
}
