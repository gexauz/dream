import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  welcomeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeText: { fontSize: 20, fontWeight: 'bold', color: '#3d1e00' },
  container: { flex: 1, padding: 16, backgroundColor: '#fff7e0' },

  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },

  cardThreeColumn: {
    width: 150,
    backgroundColor: '#3d1e00',
    padding: 16,
    borderRadius: 14,
    justifyContent: 'center',
    elevation: 4,
  },

  card: {
    width: 160,
    backgroundColor: '#fff',
    padding: 16,
    
    borderRadius: 14,
    elevation: 4,
    marginBottom: 12,
  },

  iconValueRow: { flexDirection: 'row', alignItems: 'center' },
  cardIconInline: { marginRight: 8 },

  valueGold: { fontSize: 22, fontWeight: 'bold', color: '#cfa700' },
  labelBrown: { marginTop: 6, fontSize: 14, color: '#3d1e00' },

  valueSmall: { fontSize: 18, fontWeight: 'bold', color: '#ffe358' },
  labelSmall: { fontSize: 12, color: '#fff', marginTop: 4 },

  todayRow: {
    backgroundColor: '#3d1e00',
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
  },
  todayText: { alignItems: 'flex-end' },
  todayCount: { fontSize: 32, fontWeight: 'bold', color: '#ffe358' },
  todayLabel: { color: '#fff' },
  todayDate: { color: '#ccc', fontSize: 12 },

  subHeading: { fontSize: 18, fontWeight: 'bold', color: '#3d1e00', marginBottom: 10 },

  projectItem: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3,
    marginBottom: 12,
  },

  projectIcon: { marginRight: 12 },
  projectDetails: { flex: 1 },

  projectName: { fontSize: 15, fontWeight: 'bold', color: '#3d1e00' },
  projectLocation: { fontSize: 13, color: '#555' },

  noProjects: { textAlign: 'center', color: '#777', marginTop: 10 },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff7e0',
  },
});
