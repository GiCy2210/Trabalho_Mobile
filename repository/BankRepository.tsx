import axios from 'axios';

export interface BankInfo {
    ispb: string,
    name: string,
    code: number,
    fullName: string,
};

export class BankRepository {
    static async getBankByCode (code: string): Promise<BankInfo> {
        const bankBaseUrl = 'https://brasilapi.com.br/api/banks/v1';
        try {
            const response = await axios.get(`${bankBaseUrl}/${code}`)
            return response.data;
        } catch(error) {
            throw new Error('Banco não encontrado ou erro na requisição');
        }
    }
}