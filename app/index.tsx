import { BankInfo, BankRepository } from "@/repository/BankRepository";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
    const [code, setCode] = useState('');
    const [bankInfo, setBankInfo] = useState<BankInfo>();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleGetBankByCode = async () => {
        setError('');
        setBankInfo(undefined);
        if (!code.trim()) {
            setError("Por favor, digite um código.");
            return;
        }
        
        setLoading(true);
        try {
            const data = await BankRepository.getBankByCode(code);
            setBankInfo(data);
        } catch (err) {
            setError("Banco não encontrado ou erro na requisição");
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Buscar Banco</Text>
            
            <TextInput 
                style={styles.input}
                placeholder="Ex: 001" 
                placeholderTextColor="#999"
                keyboardType="numeric"
                onChangeText={setCode}
                value={code}
            />
            
            <TouchableOpacity 
                style={styles.button} 
                onPress={handleGetBankByCode}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Buscar Banco</Text>
                )}
            </TouchableOpacity>

            <View style={styles.resultContainer}>
                {error ? (
                    <Text style={styles.errorText}>{error}</Text>
                ) : null}

                {bankInfo && !error ? (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>{bankInfo.name}</Text>
                        <View style={styles.divider} />
                        <Text style={styles.cardText}><Text style={styles.bold}>Código:</Text> {bankInfo.code}</Text>
                        <Text style={styles.cardText}><Text style={styles.bold}>ISPB:</Text> {bankInfo.ispb}</Text>
                        <Text style={styles.cardText}><Text style={styles.bold}>Nome Completo:</Text> {bankInfo.fullName}</Text>
                    </View>
                ) : null}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f7',
        padding: 24,
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 24,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#fff',
        height: 54,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginBottom: 16,
        color: '#333',
    },
    button: {
        backgroundColor: '#007aff',
        height: 54,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#007aff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    resultContainer: {
        marginTop: 24,
        minHeight: 100,
    },
    errorText: {
        color: '#ff3b30',
        fontSize: 14,
        textAlign: 'center',
        fontWeight: '500',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 12,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginBottom: 12,
    },
    cardText: {
        fontSize: 14,
        color: '#444',
        marginBottom: 8,
        lineHeight: 20,
    },
    bold: {
        fontWeight: '700',
        color: '#1a1a1a',
    },
});