import { IRandomGenerator } from "./random-generator.interface.js";
import { Injectable } from "@nestjs/common";
import { randomBytes } from "crypto";

@Injectable()
export class RandomGenerator implements IRandomGenerator {
   public static readonly MAX_INT = Number.MAX_SAFE_INTEGER;
   public static readonly MIN_INT = Number.MIN_SAFE_INTEGER;

   public randomFloat(minValue: number = -1, maxValue: number = 1): number {
      if (maxValue > 1) {
         throw new Error(`maxValue must be less than or equal to 1`);
      } else if (minValue < -1) {
         throw new Error(`minValue must be greater or equal to negative one`);
      } else if (minValue > maxValue) {
         throw new Error(`minValue cannot be greater than maxValue`);
      }
      return (maxValue - minValue) * Math.random() - minValue;
   }

   public randomInt(
      maxValue: number = RandomGenerator.MAX_INT,
      minValue: number = 0,
   ): number {
      if (minValue < RandomGenerator.MIN_INT) {
         throw new Error(`minValue must be greater than or equal to 0`);
      } else if (maxValue > RandomGenerator.MAX_INT) {
         throw new Error(`maxValue must be greater than 1`);
      } else if (minValue > maxValue) {
         throw new Error(`minValue cannot be greater than maxValue`);
      }

      const spread = 1 + maxValue - minValue;
      if (Number.isSafeInteger(spread)) {
         return Math.floor(spread * Math.random()) + minValue;
      } else {
         // Spread can only exceed MAX_SAFE_INT when minValue is negative and maxValue > 0
         // Spread can never be negative
         const minValN = BigInt(minValue);
         const spreadBits = BigInt(maxValue) - minValN;
         const oneN = BigInt(1);
         const bits = spreadBits.toString(2).length;
         const bytes = Math.ceil(bits / 8);

         const mask = (oneN << BigInt(bits)) - oneN;
         const spreadN = spreadBits + oneN;

         while (true) {
            const val =
               BigInt("0x" + randomBytes(bytes).toString("hex")) & mask;
            if (val < spreadN) {
               // Spread may exceed MAX_INT_SAFE, but after adding minValue, the result will always be
               // between maxValue and minValue, which means it must be safe since max(maxValue) = MAX_INT_SAFE
               // and min(minValue) = MIN_INT_SAFE.
               return Number(spreadN + minValN);
            }
         }
      }
   }

   public shuffle<T>(items: T[]): void {
      const itemCount: number = items.length;
      for (let ii = itemCount - 1; ii > 0; ii--) {
         const swapIndex = this.randomInt(ii);
         if (swapIndex < ii) {
            const swapItem = items[swapIndex];
            items[swapIndex] = items[ii];
            items[ii] = swapItem;
         }
      }
   }
}
