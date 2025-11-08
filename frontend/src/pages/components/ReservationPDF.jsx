import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica'
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    color: '#f26a2e'
  },
  section: {
    marginBottom: 15
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5
  },
  value: {
    fontSize: 12
  }
});

const ReservationPDF = ({ data }) => (
  <Document>
    <Page style={styles.page}>
      <View>
        <Text style={styles.header}>Confirmation de Réservation</Text>
        
        <View style={styles.section}>
          <Text style={styles.label}>Nom:</Text>
          <Text style={styles.value}>{data.nom}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{data.email}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{new Date(data.date).toLocaleDateString()}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Type d'événement:</Text>
          <Text style={styles.value}>{data.eventType}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Référence:</Text>
          <Text style={styles.value}>LIGHT-{Date.now()}</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export default ReservationPDF;