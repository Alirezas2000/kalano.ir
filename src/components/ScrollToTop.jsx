import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
// هنگام تغییر مسیر، اسکرول به ابتدای صفحه بازمی‌گردد.
export default function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
