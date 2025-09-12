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

// 提现方式数据
const payoutMethods = [
  { id: 'bankcard', name: 'Bankcard', selected: true },
  { id: 'usdt', name: 'USDT', selected: false },
];

// 银行卡数据
const bankCards = [
  { id: 1, number: '123************3131', type: 'Visa' },
];

// USDT 地址数据
const usdtAddresses = [
  { id: 1, address: 'TNDi**************************4sG3', type: 'USDT' },
];

export default function WithdrawalScreen() {
  const [selectedPayout, setSelectedPayout] = useState('bankcard');
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [balance] = useState(885882.323);

  const handlePayoutSelect = (id: string) => {
    setSelectedPayout(id);
  };

  const handleWithdrawal = () => {
    // 处理提现逻辑
    console.log('Withdrawal amount:', withdrawalAmount);
    console.log('Payout method:', selectedPayout);
  };

    
  const renderBalance = () => (
    <View style={styles.balanceContainer}>
      <Text style={styles.balanceLabel}>Balance:</Text>
      <Text style={styles.balanceAmount}>₹ {balance.toLocaleString()}</Text>
    </View>
  );

  const renderWithdrawalAmount = () => (
    <View style={styles.inputContainer}>
      <View style={styles.inputWrapper}>
        <Text style={styles.inputIcon}>💰</Text>
        <TextInput
          style={[styles.amountInput,{outline:'none'}]}
          placeholder="Enter withdrawal amount"
          placeholderTextColor="#666"
          value={withdrawalAmount}
          onChangeText={setWithdrawalAmount}
          keyboardType="numeric"
        />
      </View>
      <Text style={styles.feeText}>Fee: 0, to account 0</Text>
    </View>
  );

  const renderPayoutMethods = () => (
    <View style={styles.payoutContainer}>
      <Text style={styles.sectionTitle}>Payout</Text>
      <View style={styles.payoutOptions}>
        {payoutMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={styles.payoutOption}
            onPress={() => handlePayoutSelect(method.id)}
          >
            <View style={styles.payoutOptionLeft}>
              <View style={[
                styles.radioButton,
                selectedPayout === method.id && styles.radioButtonSelected
              ]}>
                {selectedPayout === method.id && (
                  <Text style={styles.radioButtonText}>✓</Text>
                )}
              </View>
              <Text style={styles.payoutOptionText}>{method.name}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderBankCardSection = () => {
    if (selectedPayout === 'bankcard') {
      return (
        <View style={styles.bankCardContainer}>
          <View style={styles.bankCardHeader}>
            <Text style={styles.bankCardIcon}>💳</Text>
            <Text style={styles.sectionTitle}>Select Bank Card</Text>
            <Text style={styles.expandIcon}>^</Text>
          </View>
          {bankCards.length > 0 ? (
            <View style={styles.bankCardList}>
              {bankCards.map((card) => (
                <View key={card.id} style={styles.bankCardItem}>
                  <Text style={styles.bankCardNumber}>{card.number}</Text>
                  <Text style={styles.bankCardType}>{card.type}</Text>
                </View>
              ))}
              <TouchableOpacity style={styles.addCardButton}>
                <Text style={styles.addCardText}>Add Bank Card</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.bindButton}>
              <Text style={styles.bindButtonText}>去绑定银行卡</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }
    return null;
  };

  const renderUSDTAddressSection = () => {
    if (selectedPayout === 'usdt') {
      return (
        <View style={styles.usdtContainer}>
          <View style={styles.usdtInputWrapper}>
            <Text style={styles.inputIcon}>🔗</Text>
            <TextInput
              style={[styles.usdtInput,{outline:'none'}]}
              placeholder="Enter USDT address"
              placeholderTextColor="#666"
              value={usdtAddresses[0]?.address || ''}
              editable={false}
            />
          </View>
          {usdtAddresses.length === 0 && (
            <TouchableOpacity style={styles.bindButton}>
              <Text style={styles.bindButtonText}>去绑定提现地址</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }
    return null;
  };

  const renderPasswordInput = () => (
    <View style={styles.passwordContainer}>
      <View style={styles.passwordInputWrapper}>
        <Text style={styles.inputIcon}>🔑</Text>
        <TextInput
          style={[styles.passwordInput,{outline:'none'}]}
          placeholder="Enter your login password"
          placeholderTextColor="#666"
          value={loginPassword}
          onChangeText={setLoginPassword}
          secureTextEntry
        />
      </View>
    </View>
  );

  const renderWithdrawalButton = () => (
    <TouchableOpacity 
      style={styles.withdrawalButton}
      onPress={handleWithdrawal}
    >
      <Text style={styles.withdrawalButtonText}>Withdrawal</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <NavigationBar 
        title="Withdrawal"
        onBackPress={() => router.push("/")}
        showMenuButton={true}
        onMenuPress={() => {
          console.log('Menu pressed');
        }}
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderBalance()}
        {renderWithdrawalAmount()}
        {renderPayoutMethods()}
        {renderBankCardSection()}
        {renderUSDTAddressSection()}
        {renderPasswordInput()}
        {renderWithdrawalButton()}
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

  balanceContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 4,
  },
  balanceAmount: {
    color: GameThemeColors.primary,
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  inputIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  feeText: {
    color: '#999',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  payoutContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: GameThemeColors.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  payoutOptions: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
  },
  payoutOption: {
    paddingVertical: 12,
  },
  payoutOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.3)',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: GameThemeColors.primary,
    backgroundColor: GameThemeColors.primary,
  },
  radioButtonText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  payoutOptionText: {
    color: '#fff',
    fontSize: 16,
  },
  bankCardContainer: {
    marginBottom: 24,
  },
  bankCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bankCardIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  expandIcon: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 'auto',
  },
  bankCardList: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
  },
  bankCardItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  bankCardNumber: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 4,
  },
  bankCardType: {
    color: '#999',
    fontSize: 12,
  },
  addCardButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  addCardText: {
    color: GameThemeColors.primary,
    fontSize: 14,
  },
  usdtContainer: {
    marginBottom: 24,
  },
  usdtInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  usdtInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  passwordContainer: {
    marginBottom: 24,
  },
  passwordInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  passwordInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  bindButton: {
    backgroundColor: GameThemeColors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 4,
  },
  bindButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  withdrawalButton: {
    backgroundColor: GameThemeColors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 8,
  },
  withdrawalButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
