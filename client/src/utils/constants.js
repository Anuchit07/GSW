export const NAME_TYPES = [
  { value: 'นาย', label: 'นาย' },
  { value: 'นาง', label: 'นาง' },
  { value: 'นางสาว', label: 'นางสาว' },
  { value: 'ว่าที่ร้อยตรี', label: 'ว่าที่ร้อยตรี' }
]

export const MONTHS = [
  { value: 1, label: 'มกราคม' },
  { value: 2, label: 'กุมภาพันธ์' },
  { value: 3, label: 'มีนาคม' },
  { value: 4, label: 'เมษายน' },
  { value: 5, label: 'พฤษภาคม' },
  { value: 6, label: 'มิถุนายน' },
  { value: 7, label: 'กรกฎาคม' },
  { value: 8, label: 'สิงหาคม' },
  { value: 9, label: 'กันยายน' },
  { value: 10, label: 'ตุลาคม' },
  { value: 11, label: 'พฤศจิกายน' },
  { value: 12, label: 'ธันวาคม' }
]

export const ACADEMIC_YEARS = [
  { value: 2565, label: '2565' },
  { value: 2566, label: '2566' },
  { value: 2567, label: '2567' },
  { value: 2568, label: '2568' },
  { value: 2569, label: '2569' },
  { value: 2570, label: '2570' }
]

export const DAYS = Array.from({ length: 31 }, (_, i) => ({
  value: i + 1,
  label: String(i + 1)
}))

export const YEARS = Array.from({ length: 10 }, (_, i) => ({
  value: 2565 + i,
  label: String(2565 + i)
}))