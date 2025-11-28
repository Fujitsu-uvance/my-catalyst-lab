'use server';

import { getProductFaqMetafields, Variables as ProductFaqVariables } from '../_data/component-data';

export const getNextProductFaqs = async(variables: ProductFaqVariables) => {
  //throw new Error("Something went wrong");
  return await getProductFaqMetafields(variables);
}
