import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';
import moment = require("moment");
import { DISCOUNT } from "../constants";
import { CarDto } from "../dto/car.dto";

@Injectable()
export class DiscountInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data: CarDto[] | CarDto) => {
        const start = moment().subtract(12, 'month');
        const end = moment().subtract(18, 'month');
        const res = data ? (typeof data === 'object' ? [data] : data) : [];

        return res.map((item: CarDto) => {
          const carDate = moment(item.firstRegistrationDate);
          const isBetween = carDate.isBetween(end, start, null, '()');

          if (isBetween) {
            return { ...item, price: +item.price * DISCOUNT }
          } else return item;
        })
      })
    );
  }
}