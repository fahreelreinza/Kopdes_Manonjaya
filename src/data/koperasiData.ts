import { KoperasiCMSData } from '../types';
import rawData from './koperasiData.json';

export const koperasiData: KoperasiCMSData = rawData as unknown as KoperasiCMSData;

export const formatRupiah = (number: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(number);
};

export const generateWhatsAppLink = (
  phone: string,
  message: string
): string => {
  const cleanedPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanedPhone}?text=${encodedMessage}`;
};
