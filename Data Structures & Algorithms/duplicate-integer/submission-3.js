class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const newArr = new Set();
        for(let a of nums){
            if (newArr.has(a)){
                return true;
            }
            newArr.add(a)
        }
        return false
    }
}



/**
 * for (let i=0;i<nums.length;i++){
            for (let j=i+1;j<nums.length;j++){
                // console.log(nums[i], nums[j]);
                if(nums[i] === nums[j]){
                    return true;
                }
            }
        }
        return false;
 */