import { useCountUp } from '@/hooks/useCountUp';

interface CountUpNumberProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

const CountUpNumber = ({ end, suffix = '', duration = 2000, className }: CountUpNumberProps) => {
  const { count, ref } = useCountUp({ end, duration });

  const formatNumber = (num: number) => {
    return num.toLocaleString('vi-VN');
  };

  return (
    <div ref={ref} className={className}>
      {formatNumber(count)}{suffix}
    </div>
  );
};

export default CountUpNumber;
