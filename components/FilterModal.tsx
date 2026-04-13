import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../context/ThemeContext';
import { newsService } from '../services/newsService';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (from?: string, to?: string, source?: string) => void;
}

export function FilterModal({ visible, onClose, onApply }: FilterModalProps) {
  const { isDark } = useTheme();
  const [sources, setSources] = useState<any[]>([]);
  const [selectedSource, setSelectedSource] = useState<string | undefined>();
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  useEffect(() => {
    if (visible) {
      newsService.getSources().then(setSources).catch(console.error);
    }
  }, [visible]);

  const handleApply = () => {
    const fromStr = fromDate ? fromDate.toISOString().split('T')[0] : undefined;
    const toStr = toDate ? toDate.toISOString().split('T')[0] : undefined;
    onApply(fromStr, toStr, selectedSource);
    onClose();
  };

  const handleClear = () => {
    setSelectedSource(undefined);
    setFromDate(undefined);
    setToDate(undefined);
    onApply(undefined, undefined, undefined);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, isDark ? styles.modalDark : styles.modalLight]}>
          <Text style={[styles.title, isDark ? styles.textDark : styles.textLight]}>Filter</Text>

          <Text style={[styles.label, isDark ? styles.textDark : styles.textLight]}>News Source</Text>
          <ScrollView style={styles.sourceScroll} horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
               style={[styles.sourceBadge, !selectedSource && styles.sourceBadgeActive]}
               onPress={() => setSelectedSource(undefined)}
            >
              <Text style={styles.sourceText}>Any</Text>
            </TouchableOpacity>
            {sources.map(s => (
              <TouchableOpacity
                key={s.id}
                style={[styles.sourceBadge, selectedSource === s.id && styles.sourceBadgeActive]}
                onPress={() => setSelectedSource(s.id)}
              >
                <Text style={styles.sourceText}>{s.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={[styles.label, isDark ? styles.textDark : styles.textLight]}>Date Range</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity style={styles.dateBtn} onPress={() => setShowFromPicker(true)}>
              <Text>{fromDate ? fromDate.toLocaleDateString() : 'From Date'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dateBtn} onPress={() => setShowToPicker(true)}>
              <Text>{toDate ? toDate.toLocaleDateString() : 'To Date'}</Text>
            </TouchableOpacity>
          </View>

          {showFromPicker && (
            <DateTimePicker
              value={fromDate || new Date()}
              mode="date"
              display="default"
              onChange={(e, date) => {
                setShowFromPicker(false);
                if (date) setFromDate(date);
              }}
            />
          )}

          {showToPicker && (
            <DateTimePicker
              value={toDate || new Date()}
              mode="date"
              display="default"
              onChange={(e, date) => {
                setShowToPicker(false);
                if (date) setToDate(date);
              }}
            />
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={[styles.btn, styles.btnClear]} onPress={handleClear}>
              <Text style={styles.btnClearText}>Clear Filters</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnApply]} onPress={handleApply}>
              <Text style={styles.btnApplyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, minHeight: 400 },
  modalLight: { backgroundColor: '#fff' },
  modalDark: { backgroundColor: '#1E293B' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 10, marginBottom: 10 },
  sourceScroll: { flexDirection: 'row', marginBottom: 20 },
  sourceBadge: { backgroundColor: '#cbd5e1', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8, height: 32 },
  sourceBadgeActive: { backgroundColor: '#0891B2' },
  sourceText: { color: '#000', fontSize: 14 },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  dateBtn: { flex: 1, backgroundColor: '#cbd5e1', padding: 12, borderRadius: 8, marginHorizontal: 4, alignItems: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  btn: { flex: 1, padding: 16, borderRadius: 8, marginHorizontal: 8, alignItems: 'center' },
  btnClear: { backgroundColor: '#f1f5f9' },
  btnApply: { backgroundColor: '#0891B2' },
  btnClearText: { color: '#475569', fontWeight: 'bold' },
  btnApplyText: { color: '#fff', fontWeight: 'bold' },
  textLight: { color: '#0F172A' },
  textDark: { color: '#F8FAFC' },
});
