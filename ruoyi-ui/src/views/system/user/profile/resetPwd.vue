<template>
  <el-form ref="form" :model="user" :rules="rules" label-width="80px">
    <el-form-item label="旧密码" prop="oldPassword">
      <el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" show-password/>
    </el-form-item>
    <el-form-item label="新密码" prop="newPassword">
      <el-input v-model="user.newPassword" placeholder="请输入新密码" type="password" show-password/>
    </el-form-item>
    <el-form-item label="确认密码" prop="confirmPassword">
      <el-input v-model="user.confirmPassword" placeholder="请确认密码" type="password" show-password/>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" size="mini" @click="submit">保存</el-button>
      <el-button type="danger" size="mini" @click="close">关闭</el-button>
    </el-form-item>
    <el-dialog :visible.sync="isDisplay" title="密码修改成功请重新登录！" width="35%">
      密码修改成功请重新登录
      <el-button type="primary" @click="goToLogin" class="change">重新登录</el-button>
    </el-dialog>
  </el-form>


</template>

<script>
import { updateUserPwd } from "@/api/system/user";
import { clearResetToken, getResetToken, setToken } from "@/utils/auth";
import { encrypt } from "@/utils/jsencrypt";
import { getPublicKey } from "@/api/login";

export default {
  data() {
    const equalToPassword = (rule, value, callback) => {
      if (this.user.newPassword !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
    return {
      test: "1test",
      isDisplay:false,
      user: {
        oldPassword: undefined,
        newPassword: undefined,
        confirmPassword: undefined
      },
      // 表单校验
      rules: {
        oldPassword: [
          { required: true, message: "旧密码不能为空", trigger: "blur" }
        ],
        newPassword: [
          { required: true, message: "新密码不能为空", trigger: "blur" },
          { min: 8, max: 20, message: "长度在 8 到 20 个字符", trigger: "blur" },
          {
            trigger: "blur",
            validator:(rule, value, callback) => {
              const passwordReg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,20}$/
              const valid = passwordReg.test(value)
              if (!valid) {
                callback(new Error("新密码必须包含大小写字母，符号，数字"));
              } else {
                callback();
              }
            }
          }
        ],
        confirmPassword: [
          { required: true, message: "确认密码不能为空", trigger: "blur" },
          { required: true, validator: equalToPassword, trigger: "blur" }
        ]
      }
    };  },

  methods: {
    // getPublicKey() {
    //   return new Promise((resolve, reject) => {
    //     getPublicKey()
    //       .then(res => {
    //         resolve(res)
    //       })
    //       .catch(error => {
    //         reject(error)
    //       })
    //   })
    // },
    async submit() {
      const valid = await new Promise(resolve => this.$refs["form"].validate(resolve))
      if (!valid) {
        return
      }

      const resetToken = getResetToken()
      if (resetToken) {
        setToken(resetToken)
      }

      try {
        const res = await getPublicKey()
        const oldPassword = encrypt(this.user.oldPassword, res.publicKey)
        const newPassword = encrypt(this.user.newPassword, res.publicKey)
        await updateUserPwd(oldPassword, newPassword)
        clearResetToken()
        this.user.oldPassword = undefined
        this.user.newPassword = undefined
        this.user.confirmPassword = undefined
        this.$modal.msgSuccess("修改成功")
        this.isDisplay = true
      } catch (error) {
        this.$message.error('密码修改失败，请重试')
      }
    },
    goToLogin() {
      clearResetToken()
      setToken("")
      //重新登录
      this.$router.push('/login');
    },
    close() {
      this.$store.dispatch("tagsView/delView", this.$route);
      this.$router.push({ path: "/index" });
    }
  }
};
</script>
