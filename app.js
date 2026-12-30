import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, Linking, StyleSheet, Dimensions, Alert, Modal, TextInput } from 'react-native';

const BASE = 'https://' + 'yyucvwpmalfpvzmyzpgs.supabase.co';
const URL = BASE + '/rest/v1/products?select=*&order=created_at.desc';
const INS = BASE + '/rest/v1/products';
const KEY = 'sb_publishable_Yy2iGbahZQYRgpGb8rZPCg_pOF8rjXe';
const AD = 'https://' + 'asiafilm.org' + '/4/252cda1da12b7fae306173be139d6ff5';
const INIT = [
  { id: '1', title: 'Shaddar Biki (Getzner)', price: 35000, city: 'Kano', seller_whatsapp: '2349160073307', video_url: '' },
  { id: '2', title: 'iPhone 13 Pro 256GB', price: 680000, city: 'Abuja', seller_whatsapp: '2349160073307', video_url: '' },
  { id: '3', title: 'Man Gyaran Gashi da Fata', price: 12500, city: 'Hadejia', seller_whatsapp: '2349160073307', video_url: '' },
];
const H = Dimensions.get('window').height * 0.7;

const Logo = () => (
  <View style={s.logoWrap}>
    <View style={s.handle} />
    <View style={s.bag}>
      <View style={s.bagPink} />
      <View style={s.play} />
    </View>
  </View>
);

export default function App() {
  const [ha, setHa] = useState(true);
  const [items, setItems] = useState(INIT);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [city, setCity] = useState('Hadejia');
  const [phone, setPhone] = useState('2349160073307');
  const [videoUrl, setVideoUrl] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(URL, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } })
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d) && d.length) setItems(d); })
      .catch(() => {});
  }, []);

  const chat = (i) => {
    const n = String(i.seller_whatsapp || '2349160073307').replace(/[^0-9]/g, '');
    Linking.openURL('https://' + 'wa.me/' + n + '?text=' + encodeURIComponent('Salam, ' + i.title + ' - ShopReel'));
  };

  const upload = async () => {
    if (!title.trim() || !price.trim() || !videoUrl.trim()) {
      return Alert.alert(ha ? 'Cika Bayanai' : 'Missing', ha ? 'Sa suna, farashi, da link din bidiyo' : 'Enter title, price, and video link');
    }
    try {
      setBusy(true);
      const row = {
        title: title.trim(),
        price: Number(price.replace(/[^0-9.]/g, '')) || 0,
        city: city.trim() || 'Hadejia',
        seller_whatsapp: phone.replace(/[^0-9]/g, '') || '2349160073307',
        video_url: videoUrl.trim(),
      };
      const ins = await fetch(INS, {
        method: 'POST',
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=representation' },
        body: JSON.stringify(row),
      });
      const saved = ins.ok ? await ins.json() : null;
      setItems((p) => [(Array.isArray(saved) && saved[0]) || { id: String(Date.now()), ...row }, ...p]);
      setOpen(false);
      setTitle('');
      setPrice('');
      setVideoUrl('');
      Alert.alert(ha ? 'An Dora' : 'Uploaded', ha ? 'An dora bidiyon!' : 'Video uploaded!');
    } catch (e) {
      Alert.alert(ha ? 'Kuskure' : 'Error', ha ? 'An kasa dorawa.' : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const download = (i) => {
    if (!i.video_url) return Alert.alert(ha ? 'Babu Bidiyo' : 'No Video', ha ? 'Babu video_url tukuna.' : 'No video yet.');
    Linking.openURL(i.video_url);
  };

  return (
    <SafeAreaView style={s.bg}>
      <View style={s.bar}>
        <TouchableOpacity style={s.row} onPress={() => setHa(!ha)}>
          <Logo />
          <Text style={s.top}>{ha ? 'ShopReel (EN)' : 'ShopReel (HA)'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.up} onPress={() => setOpen(true)}>
          <Text style={s.txt}>{ha ? '+ Dora Bidiyo' : '+ Upload'}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={items}
        pagingEnabled
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.city}>{item.city}</Text>
            <Text style={s.title}>{item.title}</Text>
            <Text style={s.price}>N{Number(item.price).toLocaleString()}</Text>
            <TouchableOpacity style={s.btn} onPress={() => chat(item)}>
              <Text style={s.txt}>{ha ? 'Tuntubi Mai Sayarwa (WhatsApp)' : 'Chat Seller (WhatsApp)'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.dl} onPress={() => download(item)}>
              <Text style={s.txt}>{ha ? 'Sauke Bidiyo' : 'Download Video'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.ad} onPress={() => Linking.openURL(AD)}>
              <Text style={s.txt}>{ha ? 'Tallan Musamman' : 'Sponsored'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <Modal visible={open} transparent animationType="slide">
        <View style={s.mBg}>
          <View style={s.mBox}>
            <Text style={s.title}>{ha ? 'Dora Bidiyo' : 'Upload Video'}</Text>
            <TextInput style={s.inp} placeholder={ha ? 'Sunan kaya' : 'Title'} placeholderTextColor="#9CA3AF" value={title} onChangeText={setTitle} />
            <TextInput style={s.inp} placeholder={ha ? 'Farashi (N)' : 'Price'} placeholderTextColor="#9CA3AF" keyboardType="numeric" value={price} onChangeText={setPrice} />
            <TextInput style={s.inp} placeholder={ha ? 'Gari' : 'City'} placeholderTextColor="#9CA3AF" value={city} onChangeText={setCity} />
            <TextInput style={s.inp} placeholder="WhatsApp (234...)" placeholderTextColor="#9CA3AF" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
            <TextInput style={s.inp} placeholder={ha ? 'Link din bidiyo (https://...)' : 'Video URL (https://...)'} placeholderTextColor="#9CA3AF" value={videoUrl} onChangeText={setVideoUrl} />
            <TouchableOpacity style={s.dl} disabled={busy} onPress={upload}>
              <Text style={s.txt}>{busy ? '...' : ha ? 'Dora Yanzu' : 'Upload Now'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.off} disabled={busy} onPress={() => setOpen(false)}>
              <Text style={s.txt}>{ha ? 'Soke' : 'Cancel'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#0D0D12', padding: 16, paddingTop: 42 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoWrap: { width: 34, height: 36, alignItems: 'center', justifyContent: 'flex-end' },
  handle: { width: 16, height: 10, borderWidth: 3, borderBottomWidth: 0, borderColor: '#FF2E93', borderTopLeftRadius: 8, borderTopRightRadius: 8, marginBottom: -2 },
  bag: { width: 30, height: 26, backgroundColor: '#E11D48', borderRadius: 6, borderWidth: 2, borderColor: '#0D0D12', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  bagPink: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 15, backgroundColor: '#FF2E93' },
  play: { width: 0, height: 0, borderTopWidth: 6, borderBottomWidth: 6, borderLeftWidth: 10, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: '#0D0D12', marginLeft: 2 },
  top: { color: '#FF2E93', fontSize: 19, fontWeight: 'bold' },
  up: { backgroundColor: '#E11D48', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10 },
  card: { height: H, backgroundColor: '#1A1A26', padding: 20, borderRadius: 18, justifyContent: 'flex-end', marginBottom: 14 },
  city: { color: '#FFB703', fontSize: 13, marginBottom: 6 },
  title: { color: '#FFF', fontSize: 21, fontWeight: 'bold', marginBottom: 8 },
  price: { color: '#4ADE80', fontSize: 20, marginVertical: 8, fontWeight: 'bold' },
  btn: { backgroundColor: '#25D366', padding: 13, borderRadius: 10, marginBottom: 10 },
  dl: { backgroundColor: '#E11D48', padding: 13, borderRadius: 10, marginBottom: 10 },
  ad: { backgroundColor: '#FF2E93', padding: 13, borderRadius: 10 },
  off: { backgroundColor: '#2D2D3F', padding: 11, borderRadius: 10 },
  txt: { color: '#FFF', textAlign: 'center', fontWeight: 'bold' },
  mBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 20 },
  mBox: { backgroundColor: '#1A1A26', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#FF2E93' },
  inp: { backgroundColor: '#0D0D12', color: '#FFF', padding: 11, borderRadius: 10, marginBottom: 10 },
});
