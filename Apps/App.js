import React, { useState } from 'react';
استيراد {
  عرض،
  نص،
  TextInput,
  TouchableOpacity,
  ورقة الأنماط،
  ScrollView،
  تنبيه،
} من 'react-native'؛
استيراد {شريط الحالة} من 'شريط حالة المعرض'؛

export default function App() {
  const [vehicle, setVehicle] = useState('سيارة');
  const [payment, setPayment] = useState('مدفوع');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const requestRide = () => {
    إذا لم يتم حذف المسافات الزائدة من المصدر أو من الهدف، {
      Alert.alert('تنبيه', 'أدخل موقع الانطلاق والوجهة');
      إرجاع؛
    }

    Alert.alert(
      'الوحة',
      `تم تجهيزها للمعاينة\nالمركبة: ${vehicle}\nمن: ${from}\n إلى: ${to}\nالدفع: ${pay}`
    );
  };

  إرجاع (
    <ScrollView style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.logo}>الوفاء</Text>
        <Text style={styles.subtitle}>للنقل والمشاوير</Text>
        <Text style={styles.city}>عطبرة - السودان</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>أهلاً بك 👋</Text>
        <Text style={styles.heading}>إلى أين تريد الذهاب؟</Text>

        <Text style={styles.label}>موقع الصلاح</Text>
        <TextInput
          style={styles.input}
          placeholder="أدخل العنصر التالي"
          القيمة = {من}
          onChangeText={setFrom}
        />

        <Text style={styles.label}>الوجهة</Text>
        <TextInput
          style={styles.input}
          placeholder="إلى أين تريد الذهاب؟"
          القيمة = {إلى}
          onChangeText={setTo}
        />

        <Text style={styles.heading}>اختر نوع السماعة</Text>

        <View style={styles.options}>
          {['سيارة', 'ركشة'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                المركبة === العنصر && الأنماط.المحددة،
              ]}
              onPress={() => setVehicle(item)}
            >
              <Text style={styles.optionEmoji}>
                {item === 'سيارة' ? '🚕' : '🛺'}
              </Text>
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.heading}> طريقة الدفع</Text>

        <View style={styles.options}>
          {['نقداً', 'بنكك').map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                الدفع === العنصر && الأنماط.المحددة،
              ]}
              onPress={() => setPayment(item)}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={requestRide}
        >
          <Text style={styles.buttonText}>اطلب مشوارك الآن</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          الوضاح.. تبدأ من هنا ❤️
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  الشاشة: {
    flex: 1,
    لون الخلفية: '#F5F7FA',
  },
  رأس الصفحة: {
    لون الخلفية: '#126B45',
    paddingTop: 65,
    paddingBottom: 35,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  الشعار: {
    حجم الخط: 42،
    وزن الخط: 'غامق'،
    اللون: '#FFFFFF',
  },
  العنوان الفرعي: {
    حجم الخط: 20
    اللون: '#FFFFFF',
    marginTop: 5,
  },
  المدينة: {
    اللون: '#D8F5E5',
    marginTop: 12,
  },
  المحتوى: {
    الحشو: 22،
  },
  مرحبًا: {
    حجم الخط: 24
    وزن الخط: 'غامق'،
    اللون: '#126B45',
  },
  العنوان: {
    حجم الخط: 19
    وزن الخط: 'غامق'،
    marginTop: 25,
    marginBottom: 12,
    اللون: '#222222',
  },
  التسمية: {
    حجم الخط: 15
    marginBottom: 8,
    اللون: '#444444',
  },
  الإدخال: {
    لون الخلفية: '#FFFFFF',
    الحشو: 16،
    borderRadius: 12,
    borderWidth: 1,
    لون الحدود: '#DDDDDD',
    marginBottom: 15,
    textAlign: 'right',
  },
  الخيارات: {
    flexDirection: 'row',
    الفجوة: 12،
  },
  الخيار: {
    flex: 1,
    لون الخلفية: '#FFFFFF',
    الحشو: 18،
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    لون الحدود: '#DDDDDD',
  },
  مُحدد: {
    لون الحدود: '#126B45',
    لون الخلفية: '#E5F4EC',
    borderWidth: 2,
  },
  optionEmoji: {
    حجم الخط: 30
  },
  نص الخيار: {
    حجم الخط: 17،
    وزن الخط: 'غامق'،
    marginTop: 5,
    اللون: '#222222',
  },
  زر: {
    لون الخلفية: '#126B45',
    الحشو: 18،
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  نص الزر: {
    اللون: '#FFFFFF',
    حجم الخط: 19
    وزن الخط: 'غامق'،
  },
  تذييل: {
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 30,
    اللون: '#777777',
  },
});
import React, { useState } from 'react';
استيراد {
  عرض،
  نص،
  TextInput,
  TouchableOpacity,
  ورقة الأنماط،
  ScrollView،
  تنبيه،
} من 'react-native'؛
استيراد {شريط الحالة} من 'شريط حالة المعرض'؛

export default function App() {
  const [vehicle, setVehicle] = useState('سيارة');
  const [payment, setPayment] = useState('مدفوع');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const requestRide = () => {
    إذا لم يتم حذف المسافات الزائدة من المصدر أو من الهدف، {
      Alert.alert('تنبيه', 'أدخل موقع الانطلاق والوجهة');
      إرجاع؛
    }

    Alert.alert(
      'الوحة',
      `تم تجهيزها للمعاينة\nالمركبة: ${vehicle}\nمن: ${from}\n إلى: ${to}\nالدفع: ${pay}`
    );
  };

  إرجاع (
    <ScrollView style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.logo}>الوفاء</Text>
        <Text style={styles.subtitle}>للنقل والمشاوير</Text>
        <Text style={styles.city}>عطبرة - السودان</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>أهلاً بك 👋</Text>
        <Text style={styles.heading}>إلى أين تريد الذهاب؟</Text>

        <Text style={styles.label}>موقع الصلاح</Text>
        <TextInput
          style={styles.input}
          placeholder="أدخل العنصر التالي"
          القيمة = {من}
          onChangeText={setFrom}
        />

        <Text style={styles.label}>الوجهة</Text>
        <TextInput
          style={styles.input}
          placeholder="إلى أين تريد الذهاب؟"
          القيمة = {إلى}
          onChangeText={setTo}
        />

        <Text style={styles.heading}>اختر نوع السماعة</Text>

        <View style={styles.options}>
          {['سيارة', 'ركشة'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                المركبة === العنصر && الأنماط.المحددة،
              ]}
              onPress={() => setVehicle(item)}
            >
              <Text style={styles.optionEmoji}>
                {item === 'سيارة' ? '🚕' : '🛺'}
              </Text>
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.heading}> طريقة الدفع</Text>

        <View style={styles.options}>
          {['نقداً', 'بنكك').map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                الدفع === العنصر && الأنماط.المحددة،
              ]}
              onPress={() => setPayment(item)}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={requestRide}
        >
          <Text style={styles.buttonText}>اطلب مشوارك الآن</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          الوضاح.. تبدأ من هنا ❤️
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  الشاشة: {
    flex: 1,
    لون الخلفية: '#F5F7FA',
  },
  رأس الصفحة: {
    لون الخلفية: '#126B45',
    paddingTop: 65,
    paddingBottom: 35,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  الشعار: {
    حجم الخط: 42،
    وزن الخط: 'غامق'،
    اللون: '#FFFFFF',
  },
  العنوان الفرعي: {
    حجم الخط: 20
    اللون: '#FFFFFF',
    marginTop: 5,
  },
  المدينة: {
    اللون: '#D8F5E5',
    marginTop: 12,
  },
  المحتوى: {
    الحشو: 22،
  },
  مرحبًا: {
    حجم الخط: 24
    وزن الخط: 'غامق'،
    اللون: '#126B45',
  },
  العنوان: {
    حجم الخط: 19
    وزن الخط: 'غامق'،
    marginTop: 25,
    marginBottom: 12,
    اللون: '#222222',
  },
  التسمية: {
    حجم الخط: 15
    marginBottom: 8,
    اللون: '#444444',
  },
  الإدخال: {
    لون الخلفية: '#FFFFFF',
    الحشو: 16،
    borderRadius: 12,
    borderWidth: 1,
    لون الحدود: '#DDDDDD',
    marginBottom: 15,
    textAlign: 'right',
  },
  الخيارات: {
    flexDirection: 'row',
    الفجوة: 12،
  },
  الخيار: {
    flex: 1,
    لون الخلفية: '#FFFFFF',
    الحشو: 18،
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    لون الحدود: '#DDDDDD',
  },
  مُحدد: {
    لون الحدود: '#126B45',
    لون الخلفية: '#E5F4EC',
    borderWidth: 2,
  },
  optionEmoji: {
    حجم الخط: 30
  },
  نص الخيار: {
    حجم الخط: 17،
    وزن الخط: 'غامق'،
    marginTop: 5,
    اللون: '#222222',
  },
  زر: {
    لون الخلفية: '#126B45',
    الحشو: 18،
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  نص الزر: {
    اللون: '#FFFFFF',
    حجم الخط: 19
    وزن الخط: 'غامق'،
  },
  تذييل: {
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 30,
    اللون: '#777777',
  },
});
import React, { useState } from 'react';
استيراد {
  عرض،
  نص،
  TextInput,
  TouchableOpacity,
  ورقة الأنماط،
  ScrollView،
  تنبيه،
} من 'react-native'؛
استيراد {شريط الحالة} من 'شريط حالة المعرض'؛

export default function App() {
  const [vehicle, setVehicle] = useState('سيارة');
  const [payment, setPayment] = useState('مدفوع');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const requestRide = () => {
    إذا لم يتم حذف المسافات الزائدة من المصدر أو من الهدف، {
      Alert.alert('تنبيه', 'أدخل موقع الانطلاق والوجهة');
      إرجاع؛
    }

    Alert.alert(
      'الوحة',
      `تم تجهيزها للمعاينة\nالمركبة: ${vehicle}\nمن: ${from}\n إلى: ${to}\nالدفع: ${pay}`
    );
  };

  إرجاع (
    <ScrollView style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.logo}>الوفاء</Text>
        <Text style={styles.subtitle}>للنقل والمشاوير</Text>
        <Text style={styles.city}>عطبرة - السودان</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>أهلاً بك 👋</Text>
        <Text style={styles.heading}>إلى أين تريد الذهاب؟</Text>

        <Text style={styles.label}>موقع الصلاح</Text>
        <TextInput
          style={styles.input}
          placeholder="أدخل العنصر التالي"
          القيمة = {من}
          onChangeText={setFrom}
        />

        <Text style={styles.label}>الوجهة</Text>
        <TextInput
          style={styles.input}
          placeholder="إلى أين تريد الذهاب؟"
          القيمة = {إلى}
          onChangeText={setTo}
        />

        <Text style={styles.heading}>اختر نوع السماعة</Text>

        <View style={styles.options}>
          {['سيارة', 'ركشة'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                المركبة === العنصر && الأنماط.المحددة،
              ]}
              onPress={() => setVehicle(item)}
            >
              <Text style={styles.optionEmoji}>
                {item === 'سيارة' ? '🚕' : '🛺'}
              </Text>
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.heading}> طريقة الدفع</Text>

        <View style={styles.options}>
          {['نقداً', 'بنكك').map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                الدفع === العنصر && الأنماط.المحددة،
              ]}
              onPress={() => setPayment(item)}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={requestRide}
        >
          <Text style={styles.buttonText}>اطلب مشوارك الآن</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          الوضاح.. تبدأ من هنا ❤️
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  الشاشة: {
    flex: 1,
    لون الخلفية: '#F5F7FA',
  },
  رأس الصفحة: {
    لون الخلفية: '#126B45',
    paddingTop: 65,
    paddingBottom: 35,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  الشعار: {
    حجم الخط: 42،
    وزن الخط: 'غامق'،
    اللون: '#FFFFFF',
  },
  العنوان الفرعي: {
    حجم الخط: 20
    اللون: '#FFFFFF',
    marginTop: 5,
  },
  المدينة: {
    اللون: '#D8F5E5',
    marginTop: 12,
  },
  المحتوى: {
    الحشو: 22،
  },
  مرحبًا: {
    حجم الخط: 24
    وزن الخط: 'غامق'،
    اللون: '#126B45',
  },
  العنوان: {
    حجم الخط: 19
    وزن الخط: 'غامق'،
    marginTop: 25,
    marginBottom: 12,
    اللون: '#222222',
  },
  التسمية: {
    حجم الخط: 15
    marginBottom: 8,
    اللون: '#444444',
  },
  الإدخال: {
    لون الخلفية: '#FFFFFF',
    الحشو: 16،
    borderRadius: 12,
    borderWidth: 1,
    لون الحدود: '#DDDDDD',
    marginBottom: 15,
    textAlign: 'right',
  },
  الخيارات: {
    flexDirection: 'row',
    الفجوة: 12،
  },
  الخيار: {
    flex: 1,
    لون الخلفية: '#FFFFFF',
    الحشو: 18،
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    لون الحدود: '#DDDDDD',
  },
  مُحدد: {
    لون الحدود: '#126B45',
    لون الخلفية: '#E5F4EC',
    borderWidth: 2,
  },
  optionEmoji: {
    حجم الخط: 30
  },
  نص الخيار: {
    حجم الخط: 17،
    وزن الخط: 'غامق'،
    marginTop: 5,
    اللون: '#222222',
  },
  زر: {
    لون الخلفية: '#126B45',
    الحشو: 18،
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  نص الزر: {
    اللون: '#FFFFFF',
    حجم الخط: 19
    وزن الخط: 'غامق'،
  },
  تذييل: {
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 30,
    اللون: '#777777',
  },
});
