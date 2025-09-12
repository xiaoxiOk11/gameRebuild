import { GameThemeColors } from '@/constants/ThemeColors';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import NavigationBar from '../../components/NavigationBar';

const { width: screenWidth } = Dimensions.get('window');

// 支付方式数据
const paymentMethods = [
  { id: 1, name: 'CSPay', subtitle: 'UPI', icon: '💎', selected: true },
  { id: 2, name: 'ccpay', subtitle: 'PAY', icon: '💎', selected: false },
  { id: 3, name: 'wowpay', subtitle: 'pay1', icon: '💎', selected: false },
  { id: 4, name: 'WinPay', subtitle: 'pay3', icon: '💎', selected: false },
  { id: 5, name: 'CashPayUsdt', subtitle: 'pay4', icon: '💎', selected: false },
  { id: 6, name: 'CashPay', subtitle: 'pay5', icon: '💎', selected: false },
  { id: 7, name: 'PayPal', subtitle: 'pay6', icon: '💎', selected: false },
  { id: 8, name: 'Stripe', subtitle: 'pay7', icon: '💎', selected: false },
  { id: 9, name: 'Razorpay', subtitle: 'pay8', icon: '💎', selected: false },
];

// 预设金额数据
const predefinedAmounts = [
  { amount: 100, bonus: 10, selected: true },
  { amount: 200, bonus: 0, selected: false },
  { amount: 300, bonus: 30, selected: false },
  { amount: 400, bonus: 40, selected: false },
  { amount: 500, bonus: 0, selected: false },
  { amount: 1000, bonus: 0, selected: false },
];

export default function RechargeScreen() {
  const [selectedPayment, setSelectedPayment] = useState(1);
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState('');
  const [totalAmount, setTotalAmount] = useState(110);
  const [cashAmount, setCashAmount] = useState(100);
  const [bonusAmount, setBonusAmount] = useState(10);

  const handlePaymentSelect = (id: number) => {
    setSelectedPayment(id);
  };

  const handleAmountSelect = (amount: number, bonus: number) => {
    setSelectedAmount(amount);
    setCashAmount(amount);
    setBonusAmount(bonus);
    setTotalAmount(amount + bonus);
  };

  const handleCustomAmountChange = (text: string) => {
    setCustomAmount(text);
    const amount = parseFloat(text) || 0;
    setCashAmount(amount);
    setTotalAmount(amount);
    setBonusAmount(0);
  };


  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.headerIcon}>💳</Text>
        <Text style={styles.headerTitle}>Select Payment Method</Text>
      </View>
    </View>
  );

  const renderPaymentMethods = () => (
    <View style={styles.paymentContainer}>
      <View style={styles.paymentGrid}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.paymentItem,
              selectedPayment === method.id && styles.paymentItemSelected
            ]}
            onPress={() => handlePaymentSelect(method.id)}
          >
            <View style={styles.paymentIconContainer}>
              <Text style={styles.paymentIcon}>{method.icon}</Text>
            </View>
            <Text style={styles.paymentName}>{method.name}</Text>
            <Text style={styles.paymentSubtitle}>{method.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSummary = () => (
    <View style={styles.summaryContainer}>
      <View style={styles.summaryItem}>
        <Text style={styles.summaryLabel}>TOTAL AMOUNT</Text>
        <Text style={styles.summaryValue}>₹{totalAmount}</Text>
      </View>
      <View style={styles.summaryItem}>
        <Text style={styles.summaryLabel}>CASH</Text>
        <Text style={styles.summaryValue}>₹{cashAmount}</Text>
      </View>
      <View style={styles.summaryItem}>
        <Text style={styles.summaryLabel}>BONUS</Text>
        <Text style={[styles.summaryValue, styles.bonusValue]}>+₹{bonusAmount}</Text>
      </View>
    </View>
  );

  const renderCustomAmount = () => (
    <View style={styles.customAmountContainer}>
      <View style={styles.customAmountHeader}>
        <Text style={styles.customAmountIcon}>✏️</Text>
        <Text style={styles.customAmountLabel}>Custom Amount</Text>
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.currencySymbol}>₹</Text>
        <TextInput
          style={[styles.amountInput,{outline:'none'}]}
          placeholder="Enter amount"
          placeholderTextColor="#666"
          value={customAmount}
          onChangeText={handleCustomAmountChange}
          keyboardType="numeric"

        />
      </View>
    </View>
  );

  const renderPredefinedAmounts = () => (
    <View style={styles.predefinedContainer}>
      <View style={styles.predefinedGrid}>
        {predefinedAmounts.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.amountButton,
              selectedAmount === item.amount && styles.amountButtonSelected
            ]}
            onPress={() => handleAmountSelect(item.amount, item.bonus)}
          >
            {item.bonus > 0 && (
              <View style={styles.bonusBadge}>
                <Text style={styles.bonusBadgeText}>+₹{item.bonus}</Text>
              </View>
            )}
            <Text style={styles.amountText}>₹{item.amount}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderProceedButton = () => (
    <TouchableOpacity style={styles.proceedButton}>
      <Text style={styles.proceedButtonText}>Proceed to Payment</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <NavigationBar 
        title="Recharge"
        onBackPress={() => router.push("/")}
        showMenuButton={true}
        onMenuPress={() => {
          // 处理菜单点击
          console.log('Menu pressed');
        }}
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderHeader()}
        {renderPaymentMethods()}
        {renderSummary()}
        {renderCustomAmount()}
        {renderPredefinedAmounts()}
        {renderProceedButton()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: GameThemeColors.primary,
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  paymentContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  paymentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  paymentItem: {
    width: (screenWidth - 12) / 4,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  paymentItemSelected: {
    borderColor: GameThemeColors.primary,
    borderWidth: 1,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 8,
  },
  paymentIconContainer: {
    width: 32,
    height: 32,
    backgroundColor: GameThemeColors.primary,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentIcon: {
    fontSize: 16,
  },
  paymentName: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
  },
  paymentSubtitle: {
    color: '#ccc',
    fontSize: 10,
    textAlign: 'center',
  },
  summaryContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryLabel: {
    color: '#999',
    fontSize: 12,
    marginBottom: 4,
  },
  summaryValue: {
    color: GameThemeColors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  bonusValue: {
    color: '#00FF88',
    textShadowColor: '#00FF88',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
    fontWeight: 'bold',
  },
  customAmountContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  customAmountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  customAmountIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  customAmountLabel: {
    color: GameThemeColors.primary,
    fontSize: 16,
    fontWeight: '600',
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 0,
  },
  currencySymbol: {
    color: '#fff',
    fontSize: 18,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    height: '100%',
    borderWidth: 0,
    outline: 'none',
    paddingLeft:15
  },
  predefinedContainer: {
    marginBottom: 30,
  },
  predefinedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  amountButton: {
    width: (screenWidth - 92) / 3,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
    position: 'relative',
  },
  amountButtonSelected: {
    borderColor: GameThemeColors.primary,
    borderWidth: 2,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 8,
  },
  amountText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bonusBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#22C55E',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
    zIndex: 1,
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 2,
  },
  bonusBadgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
  },
  proceedButton: {
    backgroundColor: GameThemeColors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  proceedButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
